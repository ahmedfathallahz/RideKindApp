@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
  py -3 -m venv .venv
) else (
  python -m venv .venv
)
if errorlevel 1 (
  echo Python was not found. Install Python 3.12 or newer and select "Add Python to PATH".
  pause
  exit /b 1
)

.venv\Scripts\python.exe -m pip install --upgrade pip
if errorlevel 1 goto failed
set DISABLE_SQLALCHEMY_CEXT=1
.venv\Scripts\python.exe -m pip install --force-reinstall --no-binary=SQLAlchemy "SQLAlchemy>=2.0,<3"
if errorlevel 1 goto failed
.venv\Scripts\python.exe -m pip install -r requirements-local.txt
if errorlevel 1 goto failed

echo.
echo Setup finished. Double-click run.bat to start RideKind.
pause
exit /b 0

:failed
echo.
echo Setup could not install the required packages. Check your internet connection and try again.
pause
exit /b 1
