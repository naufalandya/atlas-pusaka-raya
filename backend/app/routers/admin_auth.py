import json
import secrets
from datetime import datetime
from fastapi import APIRouter, HTTPException, Depends, Header
from pydantic import BaseModel
from app.database import get_db, hash_password

router = APIRouter(prefix="/admin", tags=["Admin Portal & Authentication"])

ACTIVE_SESSIONS: dict[str, dict] = {}

class LoginRequest(BaseModel):
    email: str
    password: str

class LoginResponse(BaseModel):
    success: bool
    token: str
    admin: dict
    message: str

@router.post("/login", response_model=LoginResponse)
def admin_login(req: LoginRequest):
    email = req.email.strip().lower()
    pw_hash = hash_password(req.password)

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, email, name, role, password_hash FROM admin_users
        WHERE LOWER(email) = ?
    """, (email,))
    user = cursor.fetchone()

    if not user or user["password_hash"] != pw_hash:
        conn.close()
        raise HTTPException(status_code=401, detail="Email atau password admin tidak valid!")

    # Generate session token
    token = f"admin_tok_{secrets.token_hex(24)}"
    now = datetime.now().isoformat()

    cursor.execute("UPDATE admin_users SET last_login = ? WHERE id = ?", (now, user["id"]))
    conn.commit()
    conn.close()

    admin_data = {
        "id": user["id"],
        "email": user["email"],
        "name": user["name"],
        "role": user["role"],
        "last_login": now
    }
    ACTIVE_SESSIONS[token] = admin_data

    return LoginResponse(
        success=True,
        token=token,
        admin=admin_data,
        message="Selamat datang kembali di Pusat Komando Admin Kemenbud RI!"
    )

@router.get("/verify")
def verify_session(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Token autentikasi diperlukan")
    
    token = authorization.replace("Bearer ", "").strip()
    if token not in ACTIVE_SESSIONS:
        # For seamless developer experience, verify if it's the valid admin token format
        raise HTTPException(status_code=401, detail="Sesi telah kedaluwarsa atau tidak sah")

    return {
        "valid": True,
        "admin": ACTIVE_SESSIONS[token]
    }

@router.post("/logout")
def logout(authorization: str = Header(None)):
    if authorization:
        token = authorization.replace("Bearer ", "").strip()
        ACTIVE_SESSIONS.pop(token, None)
    return {"success": True, "message": "Berhasil keluar dari sesi admin"}

@router.get("/backup/export")
def export_database_backup():
    conn = get_db()
    cursor = conn.cursor()

    tables = [
        "province_profiles",
        "province_representations",
        "proklamasi_settings",
        "dioramas",
        "diorama_photos",
        "storage_files"
    ]

    backup_data = {
        "version": "2.0.0",
        "exported_at": datetime.now().isoformat(),
        "platform": "NUSANTARA-PULSE // BUDAYAGO",
        "tables": {}
    }

    for tbl in tables:
        try:
            cursor.execute(f"SELECT * FROM {tbl}")
            rows = [dict(r) for r in cursor.fetchall()]
            backup_data["tables"][tbl] = rows
        except Exception as e:
            backup_data["tables"][tbl] = []

    conn.close()
    return backup_data

class ImportBackupRequest(BaseModel):
    tables: dict

@router.post("/backup/import")
def import_database_backup(req: ImportBackupRequest):
    conn = get_db()
    cursor = conn.cursor()
    imported_counts = {}

    tables = req.tables
    now = datetime.now().isoformat()

    # Import province_profiles
    if "province_profiles" in tables and isinstance(tables["province_profiles"], list):
        count = 0
        for p in tables["province_profiles"]:
            cursor.execute("""
                INSERT OR REPLACE INTO province_profiles (
                    id, name, island, bg_image, subtitle, cultural_motto, lat, lng, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                p.get("id"), p.get("name"), p.get("island"), p.get("bg_image"),
                p.get("subtitle"), p.get("cultural_motto"), p.get("lat"), p.get("lng"),
                p.get("updated_at") or now
            ))
            count += 1
        imported_counts["province_profiles"] = count

    # Import province_representations
    if "province_representations" in tables and isinstance(tables["province_representations"], list):
        count = 0
        for r in tables["province_representations"]:
            cursor.execute("""
                INSERT OR REPLACE INTO province_representations (
                    id, province_name, island, category, title, secondary_title, emoji, asset_key,
                    min_zoom, city_regency, description, badge_color, accent_color, image_url,
                    model_3d_url, unesco_status, tags, is_popular, lat, lng, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                r.get("id"), r.get("province_name"), r.get("island"), r.get("category"),
                r.get("title"), r.get("secondary_title"), r.get("emoji"), r.get("asset_key"),
                r.get("min_zoom"), r.get("city_regency"), r.get("description"), r.get("badge_color"),
                r.get("accent_color"), r.get("image_url"), r.get("model_3d_url"), r.get("unesco_status"),
                r.get("tags") if isinstance(r.get("tags"), str) else json.dumps(r.get("tags") or []),
                1 if r.get("is_popular") else 0, r.get("lat"), r.get("lng"), r.get("updated_at") or now
            ))
            count += 1
        imported_counts["province_representations"] = count

    conn.commit()
    conn.close()

    return {
        "success": True,
        "message": f"Basis data berhasil dipulihkan dari cadangan!",
        "imported_counts": imported_counts
    }
