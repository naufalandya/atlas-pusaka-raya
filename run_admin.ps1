# BUDAYAGO // Admin Portal Launcher PowerShell
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  [BUDAYAGO] Meluncurkan Portal Admin Terpisah (Port 5178)..." -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\admin-frontend'; npm run dev"

Write-Host "Admin Portal telah dijalankan:" -ForegroundColor Green
Write-Host "Portal Admin : http://localhost:5178" -ForegroundColor White
Write-Host "Backend API  : http://localhost:8077/docs" -ForegroundColor White

Start-Sleep -Seconds 2
Start-Process "http://localhost:5178"
