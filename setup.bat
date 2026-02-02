@echo off
echo ====================================
echo Weird Dog Games - GDD Studio System
echo ====================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ERROR: package.json not found!
    echo.
    echo Please make sure you extracted ALL files from the ZIP
    echo Current directory: %CD%
    echo.
    echo Expected files:
    echo   - package.json
    echo   - index.html
    echo   - vite.config.js
    echo   - src/ folder
    echo.
    pause
    exit /b 1
)

echo Found package.json - Good!
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Check if npm is available
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm is not available!
    echo.
    pause
    exit /b 1
)

echo npm version:
npm --version
echo.

REM Install dependencies
echo Installing dependencies...
echo This may take a few minutes...
echo.
npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Failed to install dependencies!
    echo.
    echo Common fixes:
    echo 1. Check your internet connection
    echo 2. Try running as Administrator
    echo 3. Delete node_modules folder and try again
    echo.
    pause
    exit /b 1
)

echo.
echo ====================================
echo Installation completed successfully!
echo ====================================
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo Or simply run: start.bat
echo.
pause
