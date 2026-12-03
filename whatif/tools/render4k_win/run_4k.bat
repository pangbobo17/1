@echo off
chcp 65001 >nul
title EP2 4K60 render - do not close this window
cd /d "%~dp0src"
echo ===== EP2 4K60 render ===== >> "%~dp0progress.log"
if not exist node_modules\playwright-core (
  echo installing playwright-core... >> "%~dp0progress.log"
  call npm install --no-audit --no-fund >> "%~dp0progress.log" 2>&1
)
set WORKERS=3
node render.js
echo exit code %errorlevel% >> "%~dp0progress.log"
pause
