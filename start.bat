@echo off
echo ========================================
echo    NL Data Analyst - Starting Servers
echo ========================================

echo.
echo [1/2] Starting Backend (FastAPI)...
cd backend
call venv\Scripts\activate
start cmd /k "uvicorn main:app --reload"

echo [2/2] Starting Frontend (React)...
cd ..\frontend
start cmd /k "npm start"

echo.
echo ✅ Done! Open http://localhost:3000
