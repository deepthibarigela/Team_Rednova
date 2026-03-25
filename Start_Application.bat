@echo off
title Blood Donor Registry System
echo =======================================================
echo     Starting Blood Donor Registry System (LifeDrop)
echo =======================================================
echo.
cd /d "%~dp0"

IF NOT EXIST "node_modules\" (
    echo [First Time Setup] Installing required packages...
    npm install
)

echo.
echo Starting the local server...
echo A new browser window will open automatically.
echo =======================================================
npm run dev -- --open
pause
