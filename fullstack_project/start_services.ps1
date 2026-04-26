Write-Host "Starting Node.js Backend..."
Start-Process -FilePath "node" -ArgumentList "server.js" -WorkingDirectory ".\backend"

Write-Host "Starting ML Service..."
$pythonPath = "python"
if (Test-Path ".\ml_service\.venv\Scripts\python.exe") {
    $pythonPath = ".\.venv\Scripts\python.exe"
}
Start-Process -FilePath $pythonPath -ArgumentList "-m uvicorn main:app --host 0.0.0.0 --port 8000 --reload" -WorkingDirectory ".\ml_service"

Write-Host "Starting Frontend..."
Start-Process -FilePath "npm" -ArgumentList "run dev" -WorkingDirectory ".\frontend"

Write-Host "Services are starting in separate windows. Please do not close those windows!"
Pause
