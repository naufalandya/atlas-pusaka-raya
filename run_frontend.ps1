# NUSANTARA-PULSE // Frontend Launcher PowerShell
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  [NUSANTARA-PULSE] Menjalankan Frontend Vite (Port 5177)..." -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan

Set-Location "$PSScriptRoot\frontend"
npm run dev
