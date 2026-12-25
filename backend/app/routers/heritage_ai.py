import json
import os
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
from fastapi import APIRouter, HTTPException
from app.models.schemas import SemanticSearchRequest, StoryGenerateRequest
from app.services.cultural_rag import cultural_rag

router = APIRouter(prefix="/ai", tags=["PusakaAI Cultural Intelligence"])

class CulturalChatRequest(BaseModel):
    message: str
    history: Optional[List[Dict[str, str]]] = []
    current_province: Optional[str] = None

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
SEED_FILE = os.path.join(DATA_DIR, "seed_dapobud.json")

def load_items() -> List[dict]:
    with open(SEED_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

@router.post("/semantic-search")
def semantic_search(req: SemanticSearchRequest) -> Dict[str, Any]:
    """
    Menemukan warisan budaya nusantara berdasarkan kueri semantik konsep abstrak,
    filosofi hidup, mood, atau inspirasi visual generasi muda.
    """
    items = load_items()
    query_terms = [t.strip().lower() for t in req.query.split() if len(t.strip()) > 2]
    
    scored_results = []
    
    for item in items:
        score = 0
        searchable_text = f"{item['name']} {item['description']} {item['philosophical_meaning']} {' '.join(item.get('tags', []))} {item['province']} {item['domain']}".lower()
        
        for term in query_terms:
            if term in item["name"].lower():
                score += 5
            if term in item["philosophical_meaning"].lower():
                score += 4
            if term in item["description"].lower():
                score += 2
            if any(term in tag.lower() for tag in item.get("tags", [])):
                score += 3

        if req.domain and req.domain.lower() in item["domain"].lower():
            score += 2
        if req.province and req.province.lower() in item["province"].lower():
            score += 2
        if req.only_unesco and item.get("is_unesco"):
            score += 3
        if req.only_endangered and item.get("is_endangered"):
            score += 3

        if score > 0:
            scored_results.append({
                "item": item,
                "relevance_score": score,
                "ai_reasoning": f"Warisan '{item['name']}' dari {item['province']} sangat relevan karena memiliki makna '{item['philosophical_meaning'][:90]}...'"
            })

    scored_results.sort(key=lambda x: x["relevance_score"], reverse=True)
    top_matches = scored_results[:6] if scored_results else []

    # If no exact word match, return top 3 curated inspirational items with context
    if not top_matches:
        top_matches = [
            {
                "item": item,
                "relevance_score": 1,
                "ai_reasoning": f"Inspirasi budaya unggulan berbasis domain {item['domain']} untuk tema '{req.query}'."
            }
            for item in items[:3]
        ]

    return {
        "query": req.query,
        "total_matches": len(top_matches),
        "results": top_matches,
        "ai_recommendation_summary": f"Ditemukan {len(top_matches)} kekayaan budaya nusantara yang selaras dengan inspirasi '{req.query}'."
    }

@router.post("/generate-story")
def generate_cultural_story(req: StoryGenerateRequest) -> Dict[str, Any]:
    """
    Menghasilkan narasi edukatif, naskah konten kreatif, atau ringkasan filosofis
    siap pakai untuk kreator konten dan pegiat budaya.
    """
    items = load_items()
    target_item = next((i for i in items if i["id"].lower() == req.item_id.lower()), None)
    
    if not target_item:
        raise HTTPException(status_code=404, detail="Objek budaya tidak ditemukan")

    name = target_item["name"]
    prov = target_item["province"]
    meaning = target_item["philosophical_meaning"]
    desc = target_item["description"]

    if req.format_type == "social_narrative":
        title = f"✨ Menguak Rahasia Leluhur: {name} dari {prov}"
        content = (
            f"Tahukah kamu kenapa leluhur kita di {prov} menciptakan {name}?\n\n"
            f"Bukan sekadar tradisi biasa, {name} menyimpan filosofi mendalam: {meaning}.\n\n"
            f"Dalam praktiknya, {desc}\n\n"
            f"Sebagai generasi muda penerus bangsa, mari kita bangga merawat dan merayakan warisan adiluhung ini! "
            f"Bagikan cerita ini agar api kebudayaan nusantara tak pernah padam. 🔥🇮🇩\n\n"
            f"#BudayaGo #KemenbudRI #JagaBudaya #{name.replace(' ', '')} #{prov.replace(' ', '')}"
        )
    elif req.format_type == "mythology_essay":
        title = f"📜 Telaah Kosmologis & Makna Filosofis: {name}"
        content = (
            f"Karya budaya '{name}' merefleksikan relasi ontologis masyarakat {prov} terhadap mikrokosmos dan makrokosmos. "
            f"{meaning}. Melalui perwujudan {desc}, tradisi ini mentransmisikan nilai-nilai kebajikan leluhur lintas generasi."
        )
    else:
        title = f"🎓 Modul Pembelajaran Interaktif: Mengenal {name}"
        content = (
            f"1. Asal Daerah: {prov}\n"
            f"2. Domain Kebudayaan: {target_item['domain']}\n"
            f"3. Inti Nilai Karakter: Gotong royong, keselarasan budi, dan penghormatan leluhur.\n"
            f"4. Tugas Siswa/Mahasiswa: Eksplorasi bagaimana nilai '{meaning}' dapat diterapkan dalam etika kehidupan digital saat ini."
        )

    return {
        "item_id": target_item["id"],
        "item_name": name,
        "format_type": req.format_type,
        "target_audience": req.target_audience,
        "title": title,
        "generated_content": content
    }

@router.post("/chat")
def cultural_chat(req: CulturalChatRequest) -> Dict[str, Any]:
    """
    RAG-Powered Conversational AI for Nusantara Cultural Heritage
    Grounds responses in verified SQLite database, rotating through Gemini API keys.
    """
    return cultural_rag.generate_chat_response(
        query=req.message,
        history=req.history,
        province_context=req.current_province
    )

@router.get("/chat/status")
def cultural_chat_status() -> Dict[str, Any]:
    """Status telemetry for Gemini API Pool and RAG Retriever"""
    return {
        "status": "online",
        "service": "PusakaAI Cultural RAG",
        "gemini_pool_size": len(cultural_rag.gemini_clients),
        "keys_loaded": len(cultural_rag.gemini_keys),
        "models": ["gemini-2.5-flash", "gemini-flash-latest", "gemini-2.5-flash-lite"]
    }
