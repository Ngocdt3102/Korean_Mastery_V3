@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
    python tools\install-listening-nav.py
) else (
    py -3 tools\install-listening-nav.py
)
if errorlevel 1 echo Install failed. Read docs\listening\README_LISTENING_PRODUCTION.md.
pause
