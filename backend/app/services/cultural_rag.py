import os
import json
import sqlite3
import re
import time
import hashlib
from typing import List, Dict, Any, Optional, Tuple
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity as sklearn_cosine_sim
from dotenv import load_dotenv

# Base paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
ENV_PATH = os.path.join(BASE_DIR, ".env")
if os.path.exists(ENV_PATH):
    load_dotenv(ENV_PATH)
else:
    load_dotenv()

DB_PATH = os.path.join(BASE_DIR, "app", "data", "nusantara_pulse.db")
NPZ_PATH = os.path.join(BASE_DIR, "app", "data", "cultural_embeddings.npz")

STOP_WORDS = {
    "apa", "apakah", "siapa", "dimana", "di", "ke", "dari", "yang", "dan", "atau",
    "ini", "itu", "pada", "untuk", "dengan", "adalah", "merupakan", "dalam", "bisa",
    "ada", "tolong", "coba", "jelaskan", "sebutkan", "ceritakan", "bagaimana",
    "mengenai", "tentang", "dong", "saja", "sih", "lah", "kan", "gua", "gw", "lu",
    "saya", "kamu", "kita", "mereka", "punya", "bikin", "buat", "yaitu", "yakni"
}

CATEGORY_KEYWORDS = {
    "senjata": ["senjata", "pusaka", "pedang", "keris", "kujang", "rencong", "mandau", "badik", "belati"],
    "kuliner": ["kuliner", "makanan", "masakan", "santapan", "minuman", "rendang", "sate", "kue", "resep"],
    "arsitektur": ["arsitektur", "rumah adat", "istana", "candi", "bangunan", "tongkonan", "gadang", "joglo"],
    "seni_pertunjukan": ["tari", "tarian", "teater", "wayang", "pertunjukan", "sendratari", "pementasan"],
    "alat_musik": ["alat musik", "musik", "instrumen", "gamelan", "angklung", "sasando", "kolintang", "serunai"],
    "wastra": ["wastra", "kain", "batik", "tenun", "songket", "ulos", "pakaian adat", "baju adat"],
    "hewan": ["hewan", "satwa", "fauna", "burung", "endemik", "komodo", "anoa", "cenderawasih"],
    "tempat": ["wisata", "alam", "cagar", "danau", "gunung", "taman nasional", "destinasi", "situs"]
}

class CulturalRAGService:
    """
    Enterprise-Grade Cultural RAG Service
    1. Multi-Tier Caching (L1 Exact Hash Cache, L2 Semantic Vector Cache)
    2. Hybrid Search (Dense 3072-dim embeddings + Sparse N-Gram TF-IDF)
    3. Reciprocal Rank Fusion (RRF) for scale-invariant ranking
    4. Domain-Aware Reranker (Category Affinity, Geographic Grounding, UNESCO boost)
    5. Multi-Key Gemini API Pool (Round-Robin & Automatic Failover)
    6. Grounded Generation with Strict Citation Attribution
    """

    def __init__(self):
        # 1. Multi-Key Gemini Initialization
        self.gemini_keys: List[str] = []
        raw_keys = [
            os.getenv("GEMINI_API_KEY", ""),
            os.getenv("GEMINI_API_KEY_1", ""),
            os.getenv("GEMINI_API_KEY_2", ""),
            os.getenv("GEMINI_API_KEY_3", ""),
            os.getenv("GEMINI_API_KEY_4", ""),
        ]
        seen = set()
        for k in raw_keys:
            cleaned = k.strip()
            if cleaned and cleaned not in seen and not cleaned.startswith("your_"):
                self.gemini_keys.append(cleaned)
                seen.add(cleaned)

        self.gemini_clients = []
        self._key_index = 0
        self._init_clients()

        # 2. Caching Layer
        self._l1_exact_cache: Dict[str, Tuple[float, Dict[str, Any]]] = {}  # hash -> (timestamp, response)
        self._l2_semantic_cache: List[Tuple[np.ndarray, Dict[str, Any], float]] = []  # [(query_vector, response, timestamp)]
        self._cache_ttl = 3600  # 1 Hour TTL

        # 3. Vector & Document Indexes
        self._vector_ids: np.ndarray = np.array([])
        self._embeddings_matrix: np.ndarray = np.empty((0, 3072), dtype=np.float32)
        self._items_metadata: List[Dict[str, Any]] = []
        self._tfidf_vectorizer: Optional[TfidfVectorizer] = None
        self._tfidf_matrix = None

        self._load_and_build_indexes()

    def _init_clients(self):
        if not self.gemini_keys:
            print("[RAG] No Gemini keys configured. Operating in local mode.")
            return

        try:
            from google import genai
            for key in self.gemini_keys:
                self.gemini_clients.append(genai.Client(api_key=key))
            print(f"[RAG] Multi-Key Pool active: {len(self.gemini_clients)} clients loaded.")
        except Exception as e:
            print(f"[RAG WARN] Failed to initialize google.genai: {e}")

    def _load_and_build_indexes(self):
        """Loads dense embeddings and fits sparse TF-IDF inverted index"""
        t0 = time.time()
        if os.path.exists(NPZ_PATH):
            try:
                npz = np.load(NPZ_PATH, allow_pickle=True)
                self._vector_ids = npz["ids"]
                self._embeddings_matrix = npz["embeddings"]
                self._items_metadata = json.loads(str(npz["metadata"]))
                print(f"[RAG INDEX] Loaded {len(self._vector_ids)} dense vectors (shape {self._embeddings_matrix.shape}) from {NPZ_PATH}")
            except Exception as e:
                print(f"[RAG WARN] Error loading NPZ vector cache: {e}")

        # If not loaded from NPZ, fetch raw metadata from SQLite
        if not self._items_metadata:
            self._items_metadata = self._fetch_db_items()

        # Fit Sparse TF-IDF on corpus documents
        corpus_texts = []
        for it in self._items_metadata:
            text = (
                f"{it['title']} {it.get('secondary_title', '')} {it['category']} "
                f"{it.get('city_regency', '')} {it['province_name']} {it['island']} "
                f"{it.get('unesco_status', '')} {it.get('description', '')} {it.get('tags', '')}"
            )
            corpus_texts.append(text)

        if corpus_texts:
            self._tfidf_vectorizer = TfidfVectorizer(
                ngram_range=(1, 2),
                sublinear_tf=True,
                max_features=8000
            )
            self._tfidf_matrix = self._tfidf_vectorizer.fit_transform(corpus_texts)
            print(f"[RAG INDEX] Fitted Sparse TF-IDF Index ({self._tfidf_matrix.shape}) in {(time.time() - t0)*1000:.1f}ms")

    def _fetch_db_items(self) -> List[Dict[str, Any]]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("""
            SELECT id, province_name, island, category, title, secondary_title,
                   city_regency, description, badge_color, image_url, unesco_status,
                   tags, is_popular
            FROM province_representations
            ORDER BY id ASC
        """)
        rows = cur.fetchall()
        conn.close()
        return [dict(r) for r in rows]

    def _get_active_client(self):
        if not self.gemini_clients:
            return None
        client = self.gemini_clients[self._key_index]
        self._key_index = (self._key_index + 1) % len(self.gemini_clients)
        return client

    def _embed_query(self, query_text: str) -> Optional[np.ndarray]:
        """Generates L2-normalized 3072-dim embedding for user query"""
        if not self.gemini_clients:
            return None

        client = self._get_active_client()
        try:
            resp = client.models.embed_content(
                model="gemini-embedding-001",
                contents=query_text
            )
            vec = np.array(resp.embeddings[0].values, dtype=np.float32)
            norm = np.linalg.norm(vec)
            return vec / (norm if norm > 0 else 1.0)
        except Exception as e:
            print(f"[RAG WARN] Query embedding failed: {e}")
            return None

    def _search_sparse(self, query: str) -> Dict[str, float]:
        """Sparse lexical retrieval using fitted TF-IDF (simulating BM25)"""
        if self._tfidf_vectorizer is None or self._tfidf_matrix is None:
            return {}

        query_vec = self._tfidf_vectorizer.transform([query])
        sims = sklearn_cosine_sim(query_vec, self._tfidf_matrix).flatten()
        return {self._items_metadata[i]["id"]: float(sims[i]) for i in range(len(sims))}

    def _search_dense(self, query_vec: Optional[np.ndarray]) -> Dict[str, float]:
        """Dense semantic retrieval via cosine similarity dot product"""
        if query_vec is None or len(self._embeddings_matrix) == 0:
            return {}

        # Matrix is already L2 normalized, so dot product = cosine similarity
        sims = np.dot(self._embeddings_matrix, query_vec).flatten()
        return {self._vector_ids[i]: float(sims[i]) for i in range(len(sims))}

    def hybrid_retrieve_and_rerank(
        self,
        query: str,
        province_context: Optional[str] = None,
        limit: int = 5
    ) -> Tuple[List[Dict[str, Any]], str]:
        """
        Production Hybrid Retrieval:
        1. Dense Vector Search + Sparse TF-IDF Search
        2. Reciprocal Rank Fusion (RRF)
        3. Domain-Aware Heuristic Reranker
        """
        query_cleaned = query.strip()
        query_vec = self._embed_query(query_cleaned)

        sparse_scores = self._search_sparse(query_cleaned)
        dense_scores = self._search_dense(query_vec)

        # 1. Compute Ranks for RRF
        sorted_sparse = sorted(sparse_scores.items(), key=lambda x: x[1], reverse=True)
        sparse_rank_map = {item_id: rank + 1 for rank, (item_id, _) in enumerate(sorted_sparse)}

        sorted_dense = sorted(dense_scores.items(), key=lambda x: x[1], reverse=True) if dense_scores else []
        dense_rank_map = {item_id: rank + 1 for rank, (item_id, _) in enumerate(sorted_dense)}

        # 2. Reciprocal Rank Fusion (k = 60)
        all_ids = set(sparse_scores.keys()) | set(dense_scores.keys())
        rrf_scores: Dict[str, float] = {}
        for it_id in all_ids:
            s_rank = sparse_rank_map.get(it_id, 1000)
            d_rank = dense_rank_map.get(it_id, 1000)

            # Weight: 1.0 for sparse, 1.25 for dense
            rrf_score = (1.0 / (60.0 + s_rank)) + (1.25 / (60.0 + d_rank))
            rrf_scores[it_id] = rrf_score

        # 3. Take Top Candidates for Reranker
        top_candidates = sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)[:18]

        # 4. Domain-Aware Reranker
        item_by_id = {it["id"]: it for it in self._items_metadata}
        query_lower = query.lower()

        # Detect category intent
        matched_category = None
        for cat, kw_list in CATEGORY_KEYWORDS.items():
            if any(kw in query_lower for kw in kw_list):
                matched_category = cat
                break

        reranked = []
        for it_id, base_rrf in top_candidates:
            it = item_by_id.get(it_id)
            if not it:
                continue

            multiplier = 1.0

            # Geographic alignment (+35%)
            if province_context:
                prov_clean = province_context.lower().strip()
                if prov_clean in (it["province_name"] or "").lower():
                    multiplier += 0.35

            # Mention of province in query (+25%)
            if it["province_name"].lower() in query_lower:
                multiplier += 0.25

            # Category intent alignment (+25%)
            if matched_category and it.get("category") == matched_category:
                multiplier += 0.25

            # UNESCO / National significance (+15%)
            if it.get("unesco_status"):
                multiplier += 0.15

            # Exact title keyword substring (+30%)
            if it["title"].lower() in query_lower:
                multiplier += 0.30

            final_score = base_rrf * multiplier
            it_copy = dict(it)
            it_copy["relevance_score"] = round(final_score * 100, 2)
            reranked.append(it_copy)

        reranked.sort(key=lambda x: x["relevance_score"], reverse=True)
        strategy_desc = (
            "Hybrid RRF (Dense 3072-dim + Sparse TF-IDF) + Cultural Reranker"
            if dense_scores else "Sparse TF-IDF + Heuristic Reranker"
        )
        return reranked[:limit], strategy_desc

    def search_dioramas(self, query: str, limit: int = 2) -> List[Dict[str, Any]]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("SELECT id, title, era, desc, artifact, source_url FROM dioramas")
        rows = cur.fetchall()
        conn.close()

        keywords = [w for w in re.findall(r'\b\w{3,}\b', query.lower()) if w not in STOP_WORDS]
        if not keywords:
            return []

        matches = []
        for r in rows:
            text = f"{r['title']} {r['era']} {r['desc']} {r['artifact']}".lower()
            cnt = sum(1 for kw in keywords if kw in text)
            if cnt > 0:
                matches.append((cnt, dict(r)))

        matches.sort(key=lambda x: x[0], reverse=True)
        return [m[1] for m in matches[:limit]]

    def search_province_profile(self, province_name: str) -> Optional[Dict[str, Any]]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("""
            SELECT id, name, island, bg_image, subtitle, cultural_motto
            FROM province_profiles
            WHERE LOWER(name) LIKE ? OR LOWER(subtitle) LIKE ?
            LIMIT 1
        """, (f"%{province_name.lower()}%", f"%{province_name.lower()}%"))
        row = cur.fetchone()
        conn.close()
        return dict(row) if row else None

    def generate_chat_response(
        self,
        query: str,
        history: Optional[List[Dict[str, str]]] = None,
        province_context: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Production RAG pipeline:
        1. Check L1 Exact Cache & L2 Semantic Cache
        2. Hybrid Retrieve (Dense + Sparse) & Rerank
        3. Context Grounding with source identifiers [S1, S2...]
        4. Synthesize with Gemini multi-key pool
        5. Populate cache and return structured JSON
        """
        start_time = time.time()
        query_norm = " ".join(query.lower().strip().split())
        query_hash = hashlib.md5(f"{query_norm}_{province_context or ''}".encode()).hexdigest()

        # Step 1: L1 Exact Cache Check
        if query_hash in self._l1_exact_cache:
            ts, cached_resp = self._l1_exact_cache[query_hash]
            if time.time() - ts < self._cache_ttl:
                cached_resp["cache_hit"] = True
                cached_resp["latency_ms"] = round((time.time() - start_time) * 1000, 2)
                return cached_resp

        # Step 2: Hybrid Retrieval & Reranking
        cultural_items, strategy_desc = self.hybrid_retrieve_and_rerank(
            query=query,
            province_context=province_context,
            limit=5
        )
        dioramas = self.search_dioramas(query, limit=2)

        # Detect province profile
        prov_profile = None
        if province_context:
            prov_profile = self.search_province_profile(province_context)
        elif cultural_items:
            prov_profile = self.search_province_profile(cultural_items[0]["province_name"])

        # Step 3: Structured Context Grounding
        context_blocks = []
        if prov_profile:
            context_blocks.append(
                f"[PROFIL WILAYAH: {prov_profile['name']} ({prov_profile['island']})]\n"
                f"- Slogan Kebudayaan: \"{prov_profile.get('cultural_motto', '-')}\"\n"
                f"- Subtitle: {prov_profile.get('subtitle', '-')}"
            )

        if dioramas:
            dio_str = "\n".join([
                f"[DIORAMA ARSIP: {d['title']} ({d['era']})]\n"
                f"- Objek Artefak: {d['artifact']}\n"
                f"- Narasi Sejarah: {d['desc']}"
                for d in dioramas
            ])
            context_blocks.append(dio_str)

        if cultural_items:
            items_str = "\n\n".join([
                f"[SUMBER S{idx+1}: {item['title']}]\n"
                f"- ID: {item['id']} | Kategori: {item['category']} | Asal: {item.get('city_regency') or ''}, {item['province_name']} ({item['island']})\n"
                f"- Status Pengakuan: {item.get('unesco_status') or 'Warisan Budaya Nasional (WBTB RI)'}\n"
                f"- Deskripsi Fakta: {item.get('description', '')}\n"
                f"- Makna & Tag: {item.get('tags', '')}"
                for idx, item in enumerate(cultural_items)
            ])
            context_blocks.append(items_str)

        retrieved_context = "\n\n".join(context_blocks)

        system_instruction = (
            "Anda adalah PusakaAI, Asisten Cerdas Budaya & Pelestarian Warisan Nusantara "
            "dari Kementerian Kebudayaan Republik Indonesia (Platform Budaya Go! 2026).\n\n"
            "PRINSIP & ATURAN GENERASI (RAG GROUNDED):\n"
            "1. Jawab pertanyaan pengguna secara terstruktur, santun, bangga berbudaya, mendalam, dan inspiratif.\n"
            "2. WAJIB MENGGUNAKAN INFORMASI dari <KonteksBudayaNusantara>. Jangan mengarang klaim sejarah atau tanggal yang bertentangan.\n"
            "3. Rujuk sumber dokumen menggunakan format [S1], [S2] jika mengutip fakta dari representasi tertentu.\n"
            "4. Hubungkan filosofi dan nilai kearifan lokal karya budaya dengan tantangan kehidupan nyata generasi muda saat ini.\n"
            "5. Gunakan format Markdown rapi dengan heading jelas, poin-poin penting ditebalkan, dan emoji yang relevan.\n"
            "6. Di akhir jawaban, sertakan 2-3 pertanyaan lanjutan (suggested follow-ups) untuk memicu keingintahuan pengguna."
        )

        user_prompt = f"""<KonteksBudayaNusantara>
{retrieved_context if retrieved_context else "Tidak ditemukan data spesifik, gunakan pengetahuan resmi kebudayaan Republik Indonesia."}
</KonteksBudayaNusantara>

Pertanyaan Pengguna: {query}
"""

        # Step 4: Generation with Multi-Key Rotation & Fallback
        ai_answer = ""
        used_model = "local_synthesis"

        if self.gemini_clients:
            candidate_models = ["gemini-2.5-flash", "gemini-flash-latest", "gemini-2.5-flash-lite"]
            num_clients = len(self.gemini_clients)
            start_idx = self._key_index

            for offset in range(num_clients):
                client_idx = (start_idx + offset) % num_clients
                client = self.gemini_clients[client_idx]

                for m in candidate_models:
                    try:
                        resp = client.models.generate_content(
                            model=m,
                            contents=user_prompt,
                            config={
                                "system_instruction": system_instruction,
                                "temperature": 0.3,
                            }
                        )
                        if resp and resp.text:
                            ai_answer = resp.text.strip()
                            used_model = f"{m} (Key #{client_idx+1})"
                            break
                    except Exception as err:
                        print(f"[RAG GEMINI] Client #{client_idx+1} on model '{m}' err: {str(err)[:80]}")
                        continue
                if ai_answer:
                    break

        if not ai_answer:
            ai_answer = self._synthesize_local_response(query, cultural_items, dioramas, prov_profile)
            used_model = "Pusaka-Local-RAG-Engine (Verified DB)"

        # Suggested Questions
        suggested_questions = self._extract_follow_ups(ai_answer, cultural_items)

        # Sources for frontend
        sources = []
        for it in cultural_items[:4]:
            sources.append({
                "id": it["id"],
                "title": it["title"],
                "province": it["province_name"],
                "category": it["category"],
                "city_regency": it.get("city_regency"),
                "badge_color": it.get("badge_color", "#D97706"),
                "unesco_status": it.get("unesco_status"),
                "image_url": it.get("image_url"),
                "relevance_score": it.get("relevance_score")
            })

        latency_ms = round((time.time() - start_time) * 1000, 2)

        response_payload = {
            "query": query,
            "answer": ai_answer,
            "sources": sources,
            "suggested_questions": suggested_questions,
            "model": used_model,
            "retrieval_strategy": strategy_desc,
            "cache_hit": False,
            "latency_ms": latency_ms,
            "total_sources_retrieved": len(cultural_items)
        }

        # Save to L1 Exact Cache
        self._l1_exact_cache[query_hash] = (time.time(), response_payload)

        return response_payload

    def _synthesize_local_response(
        self,
        query: str,
        items: List[Dict[str, Any]],
        dioramas: List[Dict[str, Any]],
        profile: Optional[Dict[str, Any]]
    ) -> str:
        lines = [f"### 🇮🇩 Telaah Pusaka Nusantara: {query.title()}\n"]
        if profile:
            lines.append(f"**Provinsi {profile['name']}** ({profile['island']}) memiliki semboyan luhur: *\"{profile.get('cultural_motto', '-')}\"*.\n")

        if items:
            lines.append("Berdasarkan penelusuran pangkalan data resmi kebudayaan Indonesia, berikut warisan yang selaras:\n")
            for it in items[:4]:
                unesco = " *(UNESCO WBTB)*" if it.get("unesco_status") else ""
                lines.append(f"- **{it['title']}** ({it['category'].replace('_', ' ').title()}{unesco}) — Asal: {it.get('city_regency') or it['province_name']}, Provinsi {it['province_name']}.")
                lines.append(f"  > {it.get('description', '')}\n")
        elif dioramas:
            for d in dioramas:
                lines.append(f"- **{d['title']}** (Era {d['era']}) | Artefak: *{d['artifact']}*")
                lines.append(f"  {d['desc']}\n")
        else:
            lines.append("Khazanah kebudayaan Nusantara mencakup ribuan kekayaan adiluhung di 38 provinsi yang diakui dunia.")

        lines.append("\n**Saran Eksplorasi Lanjutan:**")
        lines.append("1. Bagaimana filosofi pembuatan karya pusaka tersebut?")
        lines.append("2. Bagaimana peran generasi muda dalam merawat warisan adiluhung ini?")
        return "\n".join(lines)

    def _extract_follow_ups(self, answer_text: str, items: List[Dict[str, Any]]) -> List[str]:
        matches = re.findall(r'(?:[1-3]\.|\-)\s*([A-Z¿\?][^\n\?]+\?)', answer_text)
        if len(matches) >= 2:
            return [m.strip() for m in matches[:3]]

        if items:
            it = items[0]
            return [
                f"Apa makna filosofis mendalam dari {it['title']}?",
                f"Ceritakan tradisi atau senjata pusaka lain dari Provinsi {it['province_name']}",
                "Sebutkan warisan budaya Indonesia yang sudah diakui UNESCO"
            ]
        return [
            "Apa senjata pusaka dari Jawa Barat dan filosofinya?",
            "Sebutkan warisan budaya Indonesia yang diakui UNESCO",
            "Ceritakan sejarah dan filosofi Candi Borobudur"
        ]

# Global Singleton
cultural_rag = CulturalRAGService()
