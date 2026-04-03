@echo off
echo ============================================
echo GigShield Organic Design - Font Installation
echo ============================================
echo.

cd /d "%~dp0"

echo Installing organic fonts...
call npm install expo-font @expo-google-fonts/nunito @expo-google-fonts/quicksand

echo.
echo ============================================
echo Installation Complete!
echo ============================================
echo.
echo Next steps:
echo 1. Run: npm start
echo 2. Test the app on your device/simulator
echo 3. See TRANSFORMATION_GUIDE.md for details
echo.
pause
