@echo off
title NUSANTARA-PULSE // Frontend (Port 5177)
echo ============================================================
echo   [NUSANTARA-PULSE] Meluncurkan Frontend Vite (Port 5177)
echo   Local Web App : http://localhost:5177
echo ============================================================
cd /d "%~dp0frontend"

:: 1. Inject scoop shims & common node directories into PATH
set "PATH=%USERPROFILE%\scoop\shims;%USERPROFILE%\scoop\apps\fnm\current;%APPDATA%\npm;%ProgramFiles%\nodejs;%LOCALAPPDATA%\Programs\node;%PATH%"

:: 2. Initialize fnm multishell environment if available
where fnm >nul 2>nul
if %ERRORLEVEL% equ 0 (
    for /f "tokens=*" %%i in ('fnm env --use-on-cd --shell cmd 2^>nul') do %%i
)

:: 3. Try running via npm
where npm >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [INFO] Menjalankan via npm run dev...
    call npm run dev
    goto :end
)

:: 4. Fallback: Run vite via node directly
where node >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [INFO] Menjalankan langsung via node.exe...
    node node_modules\vite\bin\vite.js --port 5177 --host
    goto :end
)

:: 5. Fallback: Run via PowerShell
echo [INFO] Menjalankan via PowerShell...
powershell -NoProfile -ExecutionPolicy Bypass -Command "cd '%~dp0frontend'; npm run dev"

:end
pause
