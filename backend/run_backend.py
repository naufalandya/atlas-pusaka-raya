import sys
import uvicorn

# Ensure UTF-8 output on Windows consoles
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

if __name__ == "__main__":
    print("=" * 60)
    print("[NUSANTARA-PULSE API] Backend Kementerian Kebudayaan RI")
    print("Listening on http://localhost:8077")
    print("Interactive Swagger API Docs: http://localhost:8077/docs")
    print("=" * 60)
    uvicorn.run("app.main:app", host="0.0.0.0", port=8077, reload=False)
