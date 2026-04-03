@echo off
setlocal enabledelayedexpansion

cd /d "%~dp0"

echo Clearing Metro bundler cache...

REM Clear node_modules cache
if exist "node_modules\.cache" (
    echo Removing node_modules\.cache...
    rmdir /s /q "node_modules\.cache" 2>nul
    if !errorlevel! equ 0 (
        echo ✓ node_modules\.cache cleared
    )
)

REM Clear .expo folder
if exist ".expo" (
    echo Removing .expo folder...
    rmdir /s /q ".expo" 2>nul
    if !errorlevel! equ 0 (
        echo ✓ .expo cleared
    )
)

REM Clear Expo cache in home directory
if exist "%USERPROFILE%\.expo" (
    echo Removing %USERPROFILE%\.expo...
    rmdir /s /q "%USERPROFILE%\.expo" 2>nul
)

echo.
echo ✓ Cache cleared successfully!
echo.
echo Next steps:
echo 1. Close your Expo Go app on your device
echo 2. In the terminal, press Ctrl+C to stop Metro bundler
echo 3. Run: npx expo start --clear
echo.
pause
