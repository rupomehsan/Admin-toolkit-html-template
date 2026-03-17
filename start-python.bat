@echo off
echo ========================================
echo   Starting Admin Toolkit Server (Python)...
echo ========================================
echo.

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Python is not installed!
    echo.
    echo Please install Python from: https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)

echo Starting server on http://localhost:8000
echo Press Ctrl+C to stop the server
echo.

REM Start Python HTTP server
python -m http.server 8000

pause
