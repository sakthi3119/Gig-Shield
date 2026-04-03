@echo off
echo.
echo ========================================
echo  FULL EXPO CLEAN & REBUILD
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] Stopping Metro bundler...
taskkill /IM node.exe /F 2>nul
timeout /t 2 /nobreak

echo [2/5] Clearing cache directories...
if exist node_modules\.cache rmdir /s /q node_modules\.cache 2>nul
if exist .expo rmdir /s /q .expo 2>nul
if exist .expo-shared rmdir /s /q .expo-shared 2>nul

echo [3/5] Deleting node_modules...
if exist node_modules rmdir /s /q node_modules 2>nul

echo [4/5] Reinstalling dependencies...
call npm install

echo.
echo [5/5] Ready to start!
echo.
echo ========================================
echo NEXT STEPS:
echo 1. Close Expo Go app on your phone
echo 2. Run: npx expo start --clear
echo ========================================
echo.
pause
