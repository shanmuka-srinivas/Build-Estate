@echo off
title Property Listing Portal Runner

echo ===================================================
echo   Property Listing Portal - Real Estate System
echo ===================================================

:: Start Backend in a new window
echo.
echo [1/2] Starting Backend Server...
start "Estate Backend" cmd /k "cd backend && if not exist venv python -m venv venv && call venv\Scripts\activate && pip install -r requirements.txt && python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

:: Wait a moment for backend
timeout /t 5 /nobreak >nul

:: Start Frontend in a new window
echo.
echo [2/2] Starting Frontend Server...
start "Estate Frontend" cmd /k "cd frontend && if not exist node_modules npm install && npm run dev"

echo.
echo ===================================================
echo   System is now running!
echo.
echo   - Frontend: http://localhost:3000
echo   - Backend:  http://localhost:8000/docs
echo.
echo   Close the opened terminal windows to stop.
echo ===================================================
pause
