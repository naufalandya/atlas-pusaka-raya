# NUSANTARA-PULSE // Launcher PowerShell
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  [NUSANTARA-PULSE] Meluncurkan Fullstack Platform..." -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan

# 1. Start Backend in new window (Port 8077)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; python run_backend.py"

Start-Sleep -Seconds 2

# 2. Start Public Frontend in new window (Port 5177)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm run dev"

Start-Sleep -Seconds 2

# 3. Start Admin Frontend in new window (Port 5178)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\admin-frontend'; npm run dev"

Write-Host "Semua layanan telah dijalankan:" -ForegroundColor Green
Write-Host "Frontend Publik : http://localhost:5177" -ForegroundColor White
Write-Host "Portal Admin    : http://localhost:5178" -ForegroundColor White
Write-Host "Backend API     : http://localhost:8077/docs" -ForegroundColor White

Start-Sleep -Seconds 3
Start-Process "http://localhost:5177"
Start-Process "http://localhost:5178"
