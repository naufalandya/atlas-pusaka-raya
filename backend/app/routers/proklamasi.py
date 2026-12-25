import os
import shutil
from datetime import datetime
from typing import Optional
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from pydantic import BaseModel
from app.database import get_db, STORAGE_DIR

router = APIRouter(prefix="/proklamasi", tags=["Voice Proklamasi & Arsip Suara"])

class ProklamasiUpdate(BaseModel):
    title: Optional[str] = None
    orator: Optional[str] = None
    year: Optional[str] = None
    transcript: Optional[str] = None
    source_info: Optional[str] = None
    audio_url: Optional[str] = None

@router.get("/")
def get_active_proklamasi():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, title, orator, year, audio_url, transcript, is_active, source_info, updated_at
        FROM proklamasi_settings
        WHERE is_active = 1
        ORDER BY updated_at DESC LIMIT 1
    """)
    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Data rekaman suara proklamasi tidak ditemukan")

    data = dict(row)
    # Check if local storage audio file exists
    local_path = os.path.join(STORAGE_DIR, "audio", "proklamasi_sukarno_asli.ogg")
    data["file_exists"] = os.path.exists(local_path)
    if data["file_exists"]:
        data["file_size_bytes"] = os.path.getsize(local_path)
        data["file_size_kb"] = round(data["file_size_bytes"] / 1024, 2)

    return data

@router.put("/")
def update_proklamasi_metadata(req: ProklamasiUpdate):
    conn = get_db()
    cursor = conn.cursor()
    now = datetime.now().isoformat()

    updates = []
    params = []

    if req.title is not None:
        updates.append("title = ?")
        params.append(req.title)
    if req.orator is not None:
        updates.append("orator = ?")
        params.append(req.orator)
    if req.year is not None:
        updates.append("year = ?")
        params.append(req.year)
    if req.transcript is not None:
        updates.append("transcript = ?")
        params.append(req.transcript)
    if req.source_info is not None:
        updates.append("source_info = ?")
        params.append(req.source_info)
    if req.audio_url is not None:
        updates.append("audio_url = ?")
        params.append(req.audio_url)

    if not updates:
        conn.close()
        return {"message": "Tidak ada perubahan data"}

    updates.append("updated_at = ?")
    params.append(now)

    query = f"UPDATE proklamasi_settings SET {', '.join(updates)} WHERE id = 'proklamasi_1945'"
    cursor.execute(query, tuple(params))
    conn.commit()
    conn.close()

    return {"success": True, "message": "Metadata rekaman proklamasi berhasil diperbarui!"}

@router.post("/upload-audio")
async def upload_proklamasi_audio(file: UploadFile = File(...), orator: str = Form(None)):
    filename = file.filename or "proklamasi_audio.ogg"
    ext = os.path.splitext(filename)[1].lower()
    if ext not in [".ogg", ".mp3", ".wav", ".m4a"]:
        raise HTTPException(status_code=400, detail="Format audio harus berupa .ogg, .mp3, atau .wav")

    dest_filename = f"proklamasi_sukarno_custom_{int(datetime.now().timestamp())}{ext}"
    dest_path = os.path.join(STORAGE_DIR, "audio", dest_filename)
    main_dest_path = os.path.join(STORAGE_DIR, "audio", "proklamasi_sukarno_asli.ogg")

    try:
        content = await file.read()
        with open(dest_path, "wb") as f:
            f.write(content)
        
        # If it's an ogg file, also update the main reference
        if ext == ".ogg":
            with open(main_dest_path, "wb") as f:
                f.write(content)

        public_url = f"/storage/audio/{dest_filename}"
        now = datetime.now().isoformat()

        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            UPDATE proklamasi_settings
            SET audio_url = ?, source_info = ?, updated_at = ?
            WHERE id = 'proklamasi_1945'
        """, (
            public_url,
            f"Diperbarui via Admin Upload ({filename})",
            now
        ))
        conn.commit()
        conn.close()

        return {
            "success": True,
            "message": "File audio suara Sukarno berhasil diunggah dan diaktifkan!",
            "audio_url": public_url,
            "filename": filename,
            "size_kb": round(len(content) / 1024, 2)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gagal menyimpan file audio: {str(e)}")
