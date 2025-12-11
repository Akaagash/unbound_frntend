@echo off
echo ========================================
echo Command Gateway - Start Both Services
echo ========================================
echo.
echo This will start:
echo 1. Backend on http://localhost:3000
echo 2. Frontend on http://localhost:3001
echo.
echo Press Ctrl+C in each window to stop
echo ========================================
echo.

REM Check if backend directory exists
if not exist "..\backend" (
    echo ERROR: Backend directory not found!
    echo Please ensure backend is in parallel directory
    pause
    exit /b
)

echo Starting Backend...
start cmd /k "cd ..\backend && npm start"

timeout /t 3

echo Starting Frontend...
start cmd /k "cd /d %~dp0 && npm start"

echo.
echo ========================================
echo Both services are starting!
echo ========================================
echo Backend: http://localhost:3000
echo Frontend: http://localhost:3001
echo Test Page: %~dp0public\integration-test.html
echo ========================================
pause
