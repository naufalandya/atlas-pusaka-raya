import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.database import init_db, STORAGE_DIR
from app.routers import (
    dapobud,
    heritage_ai,
    preservation,
    admin_auth,
    proklamasi,
    dioramas,
    storage,
    provinces
)

# Initialize database schema and default seeds
init_db()

app = FastAPI(
    title="NUSANTARA-PULSE API // Kemenbud Hackathon Platform",
    description="Backend microservice for DAPOBUD cultural telemetry, semantic discovery, dynamic assets, and admin management.",
    version="2.0.0"
)

# Enable CORS for frontend Vite development server and production builds
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Local Asset Storage directory as static file server (/storage/...) with full CORS support
class CORSStaticFiles(StaticFiles):
    async def get_response(self, path: str, scope):
        response = await super().get_response(path, scope)
        response.headers["Access-Control-Allow-Origin"] = "*"
        response.headers["Access-Control-Allow-Methods"] = "GET, HEAD, OPTIONS"
        response.headers["Access-Control-Allow-Headers"] = "*"
        return response

os.makedirs(STORAGE_DIR, exist_ok=True)
app.mount("/storage", CORSStaticFiles(directory=STORAGE_DIR), name="storage")

# Include Routers
app.include_router(admin_auth.router, prefix="/api/v1")
app.include_router(proklamasi.router, prefix="/api/v1")
app.include_router(dioramas.router, prefix="/api/v1")
app.include_router(storage.router, prefix="/api/v1")
app.include_router(provinces.router, prefix="/api/v1")
app.include_router(dapobud.router, prefix="/api/v1")
app.include_router(heritage_ai.router, prefix="/api/v1")
app.include_router(preservation.router, prefix="/api/v1")

@app.get("/")
def root():
    return {
        "status": "online",
        "platform": "NUSANTARA-PULSE",
        "competition": "BUDAYA GO! 2026 - Kementerian Kebudayaan RI",
        "docs_url": "/docs",
        "dapobud_stats_url": "/api/v1/dapobud/stats",
        "dioramas_url": "/api/v1/dioramas",
        "proklamasi_url": "/api/v1/proklamasi",
        "storage_url": "/storage"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "nusantara-pulse-backend", "db": "sqlite3_active"}
