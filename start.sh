#!/bin/bash
echo "========================================"
echo "   NL Data Analyst - Starting Servers"
echo "========================================"

echo ""
echo "[1/2] Starting Backend (FastAPI)..."
cd backend
source venv/bin/activate
uvicorn main:app --reload &
BACKEND_PID=$!

echo "[2/2] Starting Frontend (React)..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Both servers running!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop both servers."

trap "kill $BACKEND_PID $FRONTEND_PID" EXIT
wait
