import json
import secrets
from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.database import get_db

router = APIRouter(prefix="/provinces", tags=["Provinces & Cultural Representations"])

class ProvinceProfileUpdate(BaseModel):
    bg_image: Optional[str] = None
    subtitle: Optional[str] = None
    cultural_motto: Optional[str] = None
    island: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None

class RepresentationCreate(BaseModel):
    id: Optional[str] = None
    province_name: str
    island: str
    category: str  # 'hewan' | 'senjata' | 'alat_musik' | 'tempat' | 'baju'
    title: str
    secondary_title: Optional[str] = ""
    emoji: Optional[str] = "🏛️"
    asset_key: Optional[str] = "keris"
    min_zoom: Optional[int] = 5
    city_regency: Optional[str] = ""
    description: str
    badge_color: Optional[str] = "#F59E0B"
    accent_color: Optional[str] = "#D97706"
    image_url: Optional[str] = ""
    model_3d_url: Optional[str] = ""
    video_url: Optional[str] = ""
    video_title: Optional[str] = ""
    unesco_status: Optional[str] = ""
    tags: Optional[List[str]] = []
    is_popular: Optional[bool] = False
    lat: Optional[float] = 0.0
    lng: Optional[float] = 0.0

class RepresentationUpdate(BaseModel):
    title: Optional[str] = None
    secondary_title: Optional[str] = None
    category: Optional[str] = None
    emoji: Optional[str] = None
    asset_key: Optional[str] = None
    description: Optional[str] = None
    badge_color: Optional[str] = None
    accent_color: Optional[str] = None
    image_url: Optional[str] = None
    model_3d_url: Optional[str] = None
    video_url: Optional[str] = None
    video_title: Optional[str] = None
    unesco_status: Optional[str] = None
    tags: Optional[List[str]] = None
    is_popular: Optional[bool] = None
    lat: Optional[float] = None
    lng: Optional[float] = None

@router.get("/")
def get_all_provinces():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM province_profiles ORDER BY name ASC")
    rows = cursor.fetchall()

    provinces = []
    for r in rows:
        p_dict = dict(r)
        p_name = p_dict["name"]

        cursor.execute("SELECT * FROM province_representations WHERE province_name = ? ORDER BY is_popular DESC", (p_name,))
        reps = []
        for rep in cursor.fetchall():
            rd = dict(rep)
            rd["tags"] = json.loads(rd["tags"]) if rd.get("tags") else []
            rd["is_popular"] = bool(rd.get("is_popular", 0))
            reps.append(rd)

        p_dict["representations"] = reps
        provinces.append(p_dict)

    conn.close()
    return provinces

@router.get("/representations")
def get_all_representations(
    province_name: Optional[str] = None,
    category: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = 100,
    offset: int = 0
):
    conn = get_db()
    cursor = conn.cursor()
    query = "SELECT * FROM province_representations WHERE 1=1"
    params = []

    if province_name:
        query += " AND LOWER(province_name) = LOWER(?)"
        params.append(province_name.strip())
    if category:
        query += " AND LOWER(category) = LOWER(?)"
        params.append(category.strip())
    if search:
        query += " AND (LOWER(title) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?) OR LOWER(tags) LIKE LOWER(?))"
        term = f"%{search.strip()}%"
        params.extend([term, term, term])

    query += " ORDER BY is_popular DESC, updated_at DESC LIMIT ? OFFSET ?"
    params.extend([limit, offset])

    cursor.execute(query, tuple(params))
    rows = cursor.fetchall()

    result = []
    for row in rows:
        rd = dict(row)
        rd["tags"] = json.loads(rd["tags"]) if rd.get("tags") else []
        rd["is_popular"] = bool(rd.get("is_popular", 0))
        result.append(rd)

    conn.close()
    return result

@router.get("/{name}")
def get_province_detail(name: str):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM province_profiles WHERE LOWER(name) = LOWER(?)", (name.strip(),))
    row = cursor.fetchone()

    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Provinsi tidak ditemukan")

    p_dict = dict(row)
    cursor.execute("SELECT * FROM province_representations WHERE LOWER(province_name) = LOWER(?) ORDER BY is_popular DESC", (name.strip(),))
    reps = []
    for rep in cursor.fetchall():
        rd = dict(rep)
        rd["tags"] = json.loads(rd["tags"]) if rd.get("tags") else []
        rd["is_popular"] = bool(rd.get("is_popular", 0))
        reps.append(rd)

    p_dict["representations"] = reps
    conn.close()
    return p_dict

@router.put("/{name}")
def update_province_profile(name: str, req: ProvinceProfileUpdate):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM province_profiles WHERE LOWER(name) = LOWER(?)", (name.strip(),))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="Provinsi tidak ditemukan")

    updates = []
    params = []
    for field, val in req.dict(exclude_unset=True).items():
        updates.append(f"{field} = ?")
        params.append(val)

    if not updates:
        conn.close()
        return {"message": "Tidak ada perubahan"}

    now = datetime.now().isoformat()
    updates.append("updated_at = ?")
    params.append(now)

    params.append(name.strip())
    cursor.execute(f"UPDATE province_profiles SET {', '.join(updates)} WHERE LOWER(name) = LOWER(?)", tuple(params))
    conn.commit()
    conn.close()

    return {"success": True, "message": f"Profil budaya provinsi {name} berhasil diperbarui!"}

@router.post("/representations")
def add_representation(req: RepresentationCreate):
    rep_id = req.id or f"REP-{secrets.token_hex(6).upper()}"
    now = datetime.now().isoformat()
    tags_json = json.dumps(req.tags or [])

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO province_representations (
            id, province_name, island, category, title, secondary_title, emoji, asset_key,
            min_zoom, city_regency, description, badge_color, accent_color, image_url,
            model_3d_url, video_url, video_title, unesco_status, tags, is_popular, lat, lng, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        rep_id, req.province_name, req.island, req.category, req.title, req.secondary_title,
        req.emoji, req.asset_key, req.min_zoom, req.city_regency, req.description,
        req.badge_color, req.accent_color, req.image_url, req.model_3d_url,
        req.video_url or "", req.video_title or req.title, req.unesco_status,
        tags_json, 1 if req.is_popular else 0, req.lat, req.lng, now
    ))
    conn.commit()
    conn.close()

    return {"success": True, "message": "Representasi budaya berhasil ditambahkan!", "id": rep_id}

@router.put("/representations/{rep_id}")
def update_representation(rep_id: str, req: RepresentationUpdate):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM province_representations WHERE id = ?", (rep_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="Representasi budaya tidak ditemukan")

    data = req.dict(exclude_unset=True)
    if "tags" in data and data["tags"] is not None:
        data["tags"] = json.dumps(data["tags"])
    if "is_popular" in data and data["is_popular"] is not None:
        data["is_popular"] = 1 if data["is_popular"] else 0

    updates = []
    params = []
    for k, v in data.items():
        updates.append(f"{k} = ?")
        params.append(v)

    if not updates:
        conn.close()
        return {"message": "Tidak ada perubahan"}

    now = datetime.now().isoformat()
    updates.append("updated_at = ?")
    params.append(now)
    params.append(rep_id)

    cursor.execute(f"UPDATE province_representations SET {', '.join(updates)} WHERE id = ?", tuple(params))
    conn.commit()
    conn.close()

    return {"success": True, "message": "Representasi budaya berhasil diperbarui!"}

@router.delete("/representations/{rep_id}")
def delete_representation(rep_id: str):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM province_representations WHERE id = ?", (rep_id,))
    affected = cursor.rowcount
    conn.commit()
    conn.close()

    if affected == 0:
        raise HTTPException(status_code=404, detail="Representasi budaya tidak ditemukan")

    return {"success": True, "message": "Representasi budaya berhasil dihapus"}
