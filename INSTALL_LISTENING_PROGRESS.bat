@echo off
cd /d "%~dp0"
python tools\install-listening-progress.py
if errorlevel 1 echo Installation failed. Check messages above.
pause
