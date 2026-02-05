@echo off
echo Starting College Attendance System (Fixed)...

echo Step 1: Creating database...
mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS Classroom_db;" 2>nul

echo Step 2: Starting Backend...
cd spring-app
start "Backend Server" cmd /k "mvnw.cmd spring-boot:run"

echo Step 3: Waiting for backend to start...
timeout /t 20

echo Step 4: Starting Frontend...
cd ..\react-app
start "Frontend Server" cmd /k "npm start"

echo.
echo System started!
echo Backend: http://127.0.0.1:8080
echo Frontend: http://localhost:3000
echo.
echo If connection fails, run check-backend.bat
pause