@echo off
REM Setup script for Instant Connect

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║          INSTANT CONNECT - Setup Script                        ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is NOT installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Then run this script again.
    pause
    exit /b 1
)

echo ✓ Node.js found
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is NOT installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ npm found
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm install failed!
    pause
    exit /b 1
)

echo.
echo ✓ Setup complete!
echo.
echo Next steps:
echo 1. Run: npm run dev
echo 2. Open http://localhost:5173 in your browser
echo.
pause
