@echo off
echo Starting Node.js Backend...
start cmd /k "cd backend && node server.js"

echo Starting ML Service...
if exist "ml_service\.venv\Scripts\python.exe" (
    start cmd /k "cd ml_service && .venv\Scripts\python.exe -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"
) else (
    start cmd /k "cd ml_service && python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"
)

echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo Services are starting in separate windows. Please do not close those windows!
pause
