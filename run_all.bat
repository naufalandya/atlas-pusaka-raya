@echo off
title NUSANTARA-PULSE // Launcher
echo ============================================================
echo   [NUSANTARA-PULSE] Meluncurkan Fullstack Platform...
echo ============================================================

:: Inject scoop shims & common node directories into PATH
set "PATH=%USERPROFILE%\scoop\shims;%USERPROFILE%\scoop\apps\fnm\current;%APPDATA%\npm;%ProgramFiles%\nodejs;%LOCALAPPDATA%\Programs\node;%PATH%"

:: Initialize fnm multishell environment if available
where fnm >nul 2>nul
if %ERRORLEVEL% equ 0 (
    for /f "tokens=*" %%i in ('fnm env --use-on-cd --shell cmd 2^>nul') do %%i
)

echo [1/3] Menjalankan Backend FastAPI (Port 8077)...
start "NUSANTARA-PULSE Backend (Port 8077)" cmd /k "cd /d "%~dp0backend" && python run_backend.py"

timeout /t 2 /nobreak >nul

echo [2/3] Menjalankan Frontend Web/Game Publik (Port 5177)...
start "NUSANTARA-PULSE Frontend (Port 5177)" cmd /k "cd /d "%~dp0" && run_frontend.bat"

timeout /t 2 /nobreak >nul

echo [3/3] Menjalankan Admin Portal Terpisah (Port 5178)...
start "NUSANTARA-PULSE Admin Portal (Port 5178)" cmd /k "cd /d "%~dp0" && run_admin.bat"

echo.
echo ============================================================
echo   SEMUA LAYANAN AKTIF!
echo   Frontend Web : http://localhost:5177
echo   Admin Portal : http://localhost:5178
echo   Backend API  : http://localhost:8077/docs
echo ============================================================
timeout /t 3 /nobreak >nul
start http://localhost:5177
start http://localhost:5178
