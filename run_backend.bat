@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
title KELANA // Backend API (FastAPI Port 8077)
echo ===================================================
echo [KELANA NUSANTARA] Menjalankan Backend FastAPI...
echo API Health: http://localhost:8077/health
echo Swagger Docs: http://localhost:8077/docs
echo ===================================================
cd /d "%~dp0backend"
python run_backend.py
pause
