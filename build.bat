@echo off
REM Dental Hospital PMS - Production Builder for Windows

setlocal enabledelayedexpansion

cls
echo.
echo ════════════════════════════════════════════
echo   Dental Hospital PMS - Production Builder
echo ════════════════════════════════════════════
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install dependencies
        exit /b 1
    )
)

REM Show menu
echo Select build target:
echo   1) Windows only
echo   2) macOS only
echo   3) Both (Windows + macOS)
echo   4) Exit
echo.
set /p choice="Enter choice [1-4]: "

if "%choice%"=="1" (
    echo.
    echo Building for Windows...
    echo.
    call npm run build:win
    if errorlevel 1 (
        echo.
        echo ❌ Windows build failed
        exit /b 1
    )
    echo.
    echo ✓ Windows build complete!
    echo Output: dist\
    echo.
) else if "%choice%"=="2" (
    echo.
    echo Building for macOS...
    echo.
    call npm run build:mac
    if errorlevel 1 (
        echo.
        echo ❌ macOS build failed
        exit /b 1
    )
    echo.
    echo ✓ macOS build complete!
    echo Output: dist\
    echo.
) else if "%choice%"=="3" (
    echo.
    echo Building for Windows and macOS...
    echo.
    call npm run build:all
    if errorlevel 1 (
        echo.
        echo ❌ Build failed
        exit /b 1
    )
    echo.
    echo ✓ All builds complete!
    echo Output: dist\
    echo.
) else if "%choice%"=="4" (
    echo Bye!
    exit /b 0
) else (
    echo ❌ Invalid choice
    exit /b 1
)

echo Files created:
dir dist /b /o:N

echo.
echo To create release packages, run:
echo   npm run release:win    # Create Windows release zip
echo   npm run release:mac    # Create macOS release zip
echo   npm run release:all    # Create all release zips
echo.

pause
