import os
import secrets
from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from pydantic import BaseModel
from app.database import get_db, STORAGE_DIR

router = APIRouter(prefix="/dioramas", tags=["Diorama Monas & Multi-Photo Engine"])

class PhotoItem(BaseModel):
    id: Optional[str] = None
    url: str
    title: Optional[str] = ""
    caption: Optional[str] = ""
    sort_order: Optional[int] = 0

class DioramaCreate(BaseModel):
    id: str
    title: str
    era: str
    desc: str
    artifact: str
    source_url: Optional[str] = ""
    pos_x: Optional[float] = 0.0
    pos_z: Optional[float] = 0.0
    display_order: Optional[int] = 0
    photos: Optional[List[PhotoItem]] = []

class DioramaUpdate(BaseModel):
    title: Optional[str] = None
    era: Optional[str] = None
    desc: Optional[str] = None
    artifact: Optional[str] = None
    source_url: Optional[str] = None
    pos_x: Optional[float] = None
    pos_z: Optional[float] = None
    display_order: Optional[int] = None

class AddPhotoRequest(BaseModel):
    url: str
    title: Optional[str] = ""
    caption: Optional[str] = ""
    sort_order: Optional[int] = 0

@router.get("/")
def get_all_dioramas():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, title, era, desc, artifact, source_url, pos_x, pos_z, display_order, created_at
        FROM dioramas
        ORDER BY display_order ASC
    """)
    rows = cursor.fetchall()

    dioramas = []
    for r in rows:
        d_dict = dict(r)
        d_id = d_dict["id"]

        # Fetch associated photos
        cursor.execute("""
            SELECT id, image_url as url, title, caption, sort_order
            FROM diorama_photos
            WHERE diorama_id = ?
            ORDER BY sort_order ASC
        """, (d_id,))
        photos = [dict(p) for p in cursor.fetchall()]

        d_dict["photos"] = photos
        # Primary image for backward compatibility
        d_dict["imageUrl"] = photos[0]["url"] if photos else ""
        d_dict["x"] = d_dict["pos_x"]
        d_dict["z"] = d_dict["pos_z"]
        dioramas.append(d_dict)

    conn.close()
    return dioramas

@router.get("/{diorama_id}")
def get_diorama_detail(diorama_id: str):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, title, era, desc, artifact, source_url, pos_x, pos_z, display_order, created_at
        FROM dioramas
        WHERE id = ?
    """, (diorama_id,))
    row = cursor.fetchone()

    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Diorama tidak ditemukan")

    data = dict(row)
    cursor.execute("""
        SELECT id, image_url as url, title, caption, sort_order
        FROM diorama_photos
        WHERE diorama_id = ?
        ORDER BY sort_order ASC
    """, (diorama_id,))
    photos = [dict(p) for p in cursor.fetchall()]
    data["photos"] = photos
    data["imageUrl"] = photos[0]["url"] if photos else ""
    data["x"] = data["pos_x"]
    data["z"] = data["pos_z"]
    conn.close()
    return data

@router.put("/{diorama_id}")
def update_diorama(diorama_id: str, req: DioramaUpdate):
    conn = get_db()
    cursor = conn.cursor()

    updates = []
    params = []
    for field, val in req.dict(exclude_unset=True).items():
        updates.append(f"{field} = ?")
        params.append(val)

    if not updates:
        conn.close()
        return {"message": "Tidak ada perubahan"}

    params.append(diorama_id)
    query = f"UPDATE dioramas SET {', '.join(updates)} WHERE id = ?"
    cursor.execute(query, tuple(params))
    conn.commit()
    conn.close()

    return {"success": True, "message": "Diorama berhasil diperbarui"}

@router.post("/{diorama_id}/photos")
def add_photo_to_diorama(diorama_id: str, req: AddPhotoRequest):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM dioramas WHERE id = ?", (diorama_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="Diorama tidak ditemukan")

    photo_id = f"{diorama_id}_{secrets.token_hex(4)}"
    now = datetime.now().isoformat()

    cursor.execute("""
        INSERT INTO diorama_photos (id, diorama_id, image_url, title, caption, sort_order, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (photo_id, diorama_id, req.url, req.title or "", req.caption or "", req.sort_order or 0, now))

    conn.commit()
    conn.close()

    return {
        "success": True,
        "message": "Foto berhasil ditambahkan ke koleksi diorama!",
        "photo": {
            "id": photo_id,
            "url": req.url,
            "title": req.title,
            "caption": req.caption,
            "sort_order": req.sort_order
        }
    }

@router.delete("/{diorama_id}/photos/{photo_id}")
def delete_diorama_photo(diorama_id: str, photo_id: str):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM diorama_photos WHERE diorama_id = ? AND id = ?", (diorama_id, photo_id))
    affected = cursor.rowcount
    conn.commit()
    conn.close()

    if affected == 0:
        raise HTTPException(status_code=404, detail="Foto tidak ditemukan")

    return {"success": True, "message": "Foto berhasil dihapus dari diorama"}

@router.post("/{diorama_id}/upload-photo")
async def upload_diorama_photo(
    diorama_id: str,
    file: UploadFile = File(...),
    title: str = Form(""),
    caption: str = Form("")
):
    filename = file.filename or "diorama_img.jpg"
    ext = os.path.splitext(filename)[1].lower()
    if ext not in [".jpg", ".jpeg", ".png", ".webp", ".gif"]:
        raise HTTPException(status_code=400, detail="Format gambar harus berupa JPG, PNG, WEBP, atau GIF")

    stored_name = f"dio_{diorama_id}_{secrets.token_hex(4)}{ext}"
    dest_path = os.path.join(STORAGE_DIR, "images", stored_name)

    content = await file.read()
    with open(dest_path, "wb") as f:
        f.write(content)

    public_url = f"/storage/images/{stored_name}"
    photo_id = f"{diorama_id}_{secrets.token_hex(4)}"
    now = datetime.now().isoformat()

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT COALESCE(MAX(sort_order), 0) + 1 as next_order FROM diorama_photos WHERE diorama_id = ?", (diorama_id,))
    next_order = cursor.fetchone()["next_order"]

    cursor.execute("""
        INSERT INTO diorama_photos (id, diorama_id, image_url, title, caption, sort_order, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (photo_id, diorama_id, public_url, title or filename, caption or "", next_order, now))
    conn.commit()
    conn.close()

    return {
        "success": True,
        "message": "Foto berhasil diunggah dan ditambahkan ke galeri diorama!",
        "photo": {
            "id": photo_id,
            "url": public_url,
            "title": title or filename,
            "caption": caption,
            "sort_order": next_order
        }
    }
