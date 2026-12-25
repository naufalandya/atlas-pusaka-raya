import uuid
from datetime import datetime
from typing import List
from fastapi import APIRouter, HTTPException
from app.models.schemas import CrowdsourceSubmission

router = APIRouter(prefix="/preservation", tags=["Crowdsource Preservation"])

# In-memory crowdsource store with seed data
SUBMISSIONS_STORE: List[dict] = [
    {
        "id": "CS-001",
        "title": "Tari Maena Nias Pesisir",
        "province": "Sumatera Utara",
        "city_district": "Kabupaten Nias Selatan",
        "domain": "Seni Pertunjukan",
        "description": "Tarian massal penyambutan tamu dengan langkah kaki berirama serempak dan pantun syair berbahasa Li Niha yang mulai jarang dilantunkan pemuda pesisir.",
        "submitter_name": "Sanggar Ono Niha",
        "submitter_organization": "Komunitas Adat Teluk Dalam",
        "upvotes": 42,
        "status": "recommended_dapobud",
        "created_at": "2026-10-24 14:30"
    },
    {
        "id": "CS-002",
        "title": "Kemahiran Anyam Daun Lontar Rote",
        "province": "Nusa Tenggara Timur",
        "city_district": "Kabupaten Rote Ndao",
        "domain": "Kemahiran Kerajinan Tradisional",
        "description": "Keahlian menganyam topi khas Ti'i Langga dan wadah haik air dari daun lontar kering, menghadapi kelangkaan pengrajin tua di atas usia 65 tahun.",
        "submitter_name": "Marten Mandala",
        "submitter_organization": "Paguyuban Pengrajin Lontar Nusak",
        "upvotes": 38,
        "status": "verified_community",
        "created_at": "2026-10-25 09:15"
    },
    {
        "id": "CS-003",
        "title": "Permainan Tradisional Gobak Sodor Pesisir",
        "province": "Jawa Timur",
        "city_district": "Kabupaten Tuban",
        "domain": "Adat Istiadat Masyarakat, Ritus, dan Perayaan",
        "description": "Permainan ketangkasan garis pantai yang melatih strategi benteng pertahanan anak-anak nelayan, terdesak oleh kecanduan gawai digital.",
        "submitter_name": "Ahmad Fauzi",
        "submitter_organization": "Forum Pemuda Bahari Tuban",
        "upvotes": 19,
        "status": "pending_curation",
        "created_at": "2026-10-26 08:00"
    }
]

@router.get("/proposals", response_model=List[CrowdsourceSubmission])
def get_crowdsource_proposals():
    return sorted(SUBMISSIONS_STORE, key=lambda x: x["upvotes"], reverse=True)

@router.post("/submit", response_model=CrowdsourceSubmission)
def submit_new_cultural_asset(submission: CrowdsourceSubmission):
    new_id = f"CS-{uuid.uuid4().hex[:6].upper()}"
    new_record = {
        "id": new_id,
        "title": submission.title,
        "province": submission.province,
        "city_district": submission.city_district,
        "domain": submission.domain,
        "description": submission.description,
        "submitter_name": submission.submitter_name,
        "submitter_organization": submission.submitter_organization or "Komunitas Independen",
        "upvotes": 1,
        "status": "pending_curation",
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M")
    }
    SUBMISSIONS_STORE.insert(0, new_record)
    return new_record

@router.post("/{proposal_id}/upvote")
def upvote_proposal(proposal_id: str):
    for item in SUBMISSIONS_STORE:
        if item["id"].lower() == proposal_id.lower():
            item["upvotes"] += 1
            if item["upvotes"] >= 30 and item["status"] == "pending_curation":
                item["status"] = "verified_community"
            elif item["upvotes"] >= 40 and item["status"] == "verified_community":
                item["status"] = "recommended_dapobud"
            return {"status": "success", "id": item["id"], "upvotes": item["upvotes"], "curation_status": item["status"]}
    raise HTTPException(status_code=404, detail="Usulan tidak ditemukan")
