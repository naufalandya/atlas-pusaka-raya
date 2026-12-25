import os
import json
import sqlite3
import time
import numpy as np
from typing import List, Dict, Any
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
ENV_PATH = os.path.join(BASE_DIR, ".env")
load_dotenv(ENV_PATH)

DB_PATH = os.path.join(BASE_DIR, "app", "data", "nusantara_pulse.db")
OUTPUT_NPZ = os.path.join(BASE_DIR, "app", "data", "cultural_embeddings.npz")
CHECKPOINT_FILE = os.path.join(BASE_DIR, "app", "data", "embeddings_checkpoint.json")

def get_items() -> List[Dict[str, Any]]:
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

def build_semantic_text(item: Dict[str, Any]) -> str:
    parts = [
        f"Karya: {item['title']}",
        f"Kategori: {item['category']}",
        f"Asal: {item['city_regency'] or ''}, Provinsi {item['province_name']} ({item['island']})",
        f"Status: {item.get('unesco_status') or 'Warisan Nasional'}",
        f"Deskripsi: {item.get('description', '')}"
    ]
    if item.get("secondary_title"):
        parts.append(f"Gelar: {item['secondary_title']}")
    if item.get("tags"):
        parts.append(f"Tag: {item['tags']}")
    return " | ".join(parts)

def generate_embeddings():
    items = get_items()
    print(f"[INDEXER] Loaded {len(items)} cultural representations from DB.")

    from google import genai
    keys = [
        os.getenv("GEMINI_API_KEY", ""),
        os.getenv("GEMINI_API_KEY_1", ""),
        os.getenv("GEMINI_API_KEY_2", ""),
        os.getenv("GEMINI_API_KEY_3", ""),
    ]
    valid_keys = list(dict.fromkeys([k.strip() for k in keys if k and not k.startswith("your_")]))
    if not valid_keys:
        print("[INDEXER ERROR] No valid Gemini keys found.")
        return

    clients = [genai.Client(api_key=k) for k in valid_keys]
    print(f"[INDEXER] Initialized {len(clients)} Gemini clients for rotation.")

    texts = [build_semantic_text(it) for it in items]
    item_ids = [it["id"] for it in items]

    # Load existing progress if any
    saved_data = {}
    if os.path.exists(CHECKPOINT_FILE):
        try:
            with open(CHECKPOINT_FILE, "r", encoding="utf-8") as f:
                saved_data = json.load(f)
            print(f"[INDEXER] Resumed from checkpoint with {len(saved_data)} cached embeddings.")
        except Exception:
            saved_data = {}

    batch_size = 25
    client_idx = 0

    for i in range(0, len(items), batch_size):
        batch_items = items[i:i + batch_size]
        batch_ids = [it["id"] for it in batch_items]
        
        # Check if already embedded
        missing_indices = [idx for idx, b_id in enumerate(batch_ids) if b_id not in saved_data]
        if not missing_indices:
            continue

        batch_texts = [texts[i + idx] for idx in missing_indices]
        target_ids = [batch_ids[idx] for idx in missing_indices]

        print(f"  -> Batch {i//batch_size + 1}/{(len(items) + batch_size - 1)//batch_size} ({len(batch_texts)} items) using Client #{client_idx+1}...")

        success = False
        for attempt in range(len(clients) * 2):
            active_client = clients[client_idx]
            try:
                resp = active_client.models.embed_content(
                    model="gemini-embedding-001",
                    contents=batch_texts
                )
                for t_id, emb in zip(target_ids, resp.embeddings):
                    saved_data[t_id] = emb.values
                success = True
                client_idx = (client_idx + 1) % len(clients)
                break
            except Exception as e:
                err_str = str(e)
                print(f"     [WARN] Client #{client_idx+1} hit: {err_str[:90]}... Switching client.")
                client_idx = (client_idx + 1) % len(clients)
                time.sleep(3)

        if not success:
            print(f"     [ERROR] Failed to embed batch {i} after rotating all clients.")
            break

        # Save checkpoint periodically
        with open(CHECKPOINT_FILE, "w", encoding="utf-8") as f:
            json.dump(saved_data, f)

        # Respectful pacing between batches
        time.sleep(2.5)

    # Assemble final matrix in item order
    all_embeddings = []
    complete_ids = []
    complete_items = []

    for it in items:
        it_id = it["id"]
        if it_id in saved_data:
            all_embeddings.append(saved_data[it_id])
            complete_ids.append(it_id)
            complete_items.append(it)

    if all_embeddings:
        matrix = np.array(all_embeddings, dtype=np.float32)
        norms = np.linalg.norm(matrix, axis=1, keepdims=True)
        norms[norms == 0] = 1.0
        matrix_normalized = matrix / norms

        np.savez_compressed(
            OUTPUT_NPZ,
            ids=np.array(complete_ids),
            embeddings=matrix_normalized,
            metadata=json.dumps(complete_items)
        )
        print(f"[INDEXER COMPLETE] Saved {len(complete_ids)} embeddings to {OUTPUT_NPZ} ({matrix_normalized.shape})!")

if __name__ == "__main__":
    generate_embeddings()
