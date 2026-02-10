@echo off
echo ==================================================
echo       A.E.G.I.S - DEFENSE SYSTEMS INITIATION
echo ==================================================
echo.

:: Check if Python is available
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python not found. Please ensure Python is installed and in your PATH.
    pause
    exit /b
)

:: Check if Node is available
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found. Please ensure Node.js is installed.
    pause
    exit /b
)

echo [INFO] Starting Backend Server...
start "AEGIS Backend" cmd /k "cd /d .. && python -m backend.app"

echo [INFO] Starting Frontend Interface...
cd frontend-react
call npm install
start "AEGIS Frontend" cmd /k "npm run dev"

echo.
echo [SUCCESS] System nodes initiated.
echo Access the interface at: http://localhost:5173
echo.
pause
