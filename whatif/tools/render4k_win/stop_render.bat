@echo off
chcp 65001 >nul
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { $_.CommandLine -like '*render.js*' } | ForEach-Object { taskkill /PID $_.ProcessId /T /F }" > "%~dp0stop.txt" 2>&1
echo stopped >> "%~dp0stop.txt"
