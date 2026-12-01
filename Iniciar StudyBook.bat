
@echo off
title StudyBook
cd /d "%~dp0"

echo Iniciando StudyBook...
start "StudyBook Server" /min cmd /c "node server.js"

timeout /t 3 /nobreak >nul

start "" "http://localhost:3000"

exit


