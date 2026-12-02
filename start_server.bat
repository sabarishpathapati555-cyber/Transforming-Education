@echo off
title LPU University Backend Server Launcher
color 0B
echo ====================================================================
echo        LPU University: Modular REST API ^& Database Server
echo ====================================================================
echo.

cd /d "%~dp0"

echo [1/3] Starting Modular Backend Server in dedicated window...
start "LPU University Backend (Port 8000)" cmd /k "color 0A && title LPU University Active API Server && python backend\run.py 8000"

echo [2/3] Waiting for server to initialize...
timeout /t 2 >nul

echo [3/3] Opening application in your default browser...
start http://localhost:8000

echo.
echo ====================================================================
echo  [SUCCESS] Server and Database are running!
echo  - Web Application:       http://localhost:8000
echo  - Interactive API Docs:  http://localhost:8000/api/docs
echo  - SQLite Database:       backend\campus_hub.db
echo ====================================================================
echo.
pause
