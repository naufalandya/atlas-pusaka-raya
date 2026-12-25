@echo off
title BUDAYAGO // Admin Portal (Port 5178)
echo ============================================================
echo   [BUDAYAGO] Meluncurkan Portal Admin Terpisah (Port 5178)
echo   Admin URL   : http://localhost:5178
echo   Backend API : http://localhost:8077
echo ============================================================
cd /d "%~dp0admin-frontend"

:: Inject scoop shims & common node directories into PATH
set "PATH=%USERPROFILE%\scoop\shims;%USERPROFILE%\scoop\apps\fnm\current;%APPDATA%\npm;%ProgramFiles%\nodejs;%LOCALAPPDATA%\Programs\node;%PATH%"

:: Initialize fnm multishell environment if available
where fnm >nul 2>nul
if %ERRORLEVEL% equ 0 (
    for /f "tokens=*" %%i in ('fnm env --use-on-cd --shell cmd 2^>nul') do %%i
)

where npm >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [INFO] Menjalankan via npm run dev...
    call npm run dev
    goto :end
)

powershell -NoProfile -ExecutionPolicy Bypass -Command "cd '%~dp0admin-frontend'; npm run dev"

:end
pause
