@echo off
cd /d "%~dp0"
python tools\install-section-navigation.py
if errorlevel 1 goto end
echo.
echo Review changedFiles and warnings. Use PowerShell: python tools/install-section-navigation.py --apply
:end
pause
