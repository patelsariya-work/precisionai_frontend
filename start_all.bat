@echo off
title PrecisionAI ? Startup
echo ================================================
echo   PrecisionAI ? Starting All Services
echo ================================================
echo.

:: Kill any stale processes on ports 3000 and 8000
echo [1/3] Clearing stale processes...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000 " 2^>nul') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8000 " 2^>nul') do taskkill /F /PID %%a >nul 2>&1
timeout /t 2 /nobreak >nul

:: Start Backend
echo [2/3] Starting Backend (FastAPI on port 8000)...
start "PrecisionAI Backend :8000" cmd /k "cd /d D:\precisionai\backend && venv\Scripts\uvicorn.exe main:app --reload --port 8000 --host 0.0.0.0"
timeout /t 3 /nobreak >nul

:: Start Frontend
echo [3/3] Starting Frontend (Next.js on port 3000)...
start "PrecisionAI Frontend :3000" cmd /k "cd /d D:\precisionai\frontend && npm run dev"

echo.
echo ================================================
echo   Both services starting...
echo   Frontend : http://localhost:3000
echo   Backend  : http://localhost:8000
echo   API Docs : http://localhost:8000/docs
echo ================================================
echo.
echo   Waiting 8 seconds then opening browser...
timeout /t 8 /nobreak >nul
start "" "http://localhost:3000"
