import os
import secrets
from datetime import datetime
from typing import Optional
from fastapi import APIRouter, HTTPException, UploadFile, File, Form, Query
from app.database import get_db, STORAGE_DIR

router = APIRouter(prefix="/storage", tags=["Local Storage & Asset Manager"])

@router.post("/upload")
async def upload_asset_file(
    file: UploadFile = File(...),
    category: str = Form("uploads")  # 'audio', 'images', 'models_3d', 'uploads'
):
    valid_categories = ["audio", "images", "models_3d", "uploads"]
    if category not in valid_categories:
        category = "uploads"

    target_dir = os.path.join(STORAGE_DIR, category)
    os.makedirs(target_dir, exist_ok=True)

    original_filename = file.filename or "file.bin"
    ext = os.path.splitext(original_filename)[1].lower()
    file_id = f"file_{secrets.token_hex(8)}"
    stored_filename = f"{datetime.now().strftime('%Y%m%d_%H%M%S')}_{secrets.token_hex(4)}{ext}"
    dest_path = os.path.join(target_dir, stored_filename)

    content = await file.read()
    with open(dest_path, "wb") as f:
        f.write(content)

    public_url = f"/storage/{category}/{stored_filename}"
    file_size = len(content)
    now = datetime.now().isoformat()

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO storage_files (id, original_filename, stored_filename, file_path, public_url, file_size, mime_type, category, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        file_id,
        original_filename,
        stored_filename,
        dest_path,
        public_url,
        file_size,
        file.content_type or "application/octet-stream",
        category,
        now
    ))
    conn.commit()
    conn.close()

    return {
        "success": True,
        "message": f"File berhasil disimpan ke storage lokal ({category})!",
        "file": {
            "id": file_id,
            "filename": original_filename,
            "url": public_url,
            "size_kb": round(file_size / 1024, 2),
            "category": category,
            "created_at": now
        }
    }

@router.get("/files")
def list_storage_files(category: Optional[str] = Query(None)):
    conn = get_db()
    cursor = conn.cursor()

    if category:
        cursor.execute("SELECT * FROM storage_files WHERE category = ? ORDER BY created_at DESC", (category,))
    else:
        cursor.execute("SELECT * FROM storage_files ORDER BY created_at DESC")

    rows = cursor.fetchall()
    files = [dict(r) for r in rows]
    conn.close()

    # Calculate total size
    total_bytes = sum(f.get("file_size", 0) for f in files)

    return {
        "total_count": len(files),
        "total_size_mb": round(total_bytes / (1024 * 1024), 2),
        "files": files
    }

@router.delete("/files/{file_id}")
def delete_storage_file(file_id: str):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT file_path FROM storage_files WHERE id = ?", (file_id,))
    row = cursor.fetchone()

    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="File tidak ditemukan di database")

    file_path = row["file_path"]
    if os.path.exists(file_path):
        try:
            os.remove(file_path)
        except Exception:
            pass

    cursor.execute("DELETE FROM storage_files WHERE id = ?", (file_id,))
    conn.commit()
    conn.close()

    return {"success": True, "message": "File berhasil dihapus dari storage lokal"}
