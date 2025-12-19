@echo off
REM Launch script for Spotify Local Player (Windows)

echo 🎵 Launching Spotify Local Player...

REM Check if node_modules exists
if not exist "node_modules\" (
    echo ❌ Dependencies not installed!
    echo Run install.bat first
    pause
    exit /b 1
)

REM Launch the app
npm start
