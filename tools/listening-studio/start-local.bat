@echo off
cd /d "%~dp0"
echo Image: http://127.0.0.1:8765/image-studio.html
echo DATA:  http://127.0.0.1:8765/data-studio.html
py -m http.server 8765 --bind 127.0.0.1
pause
