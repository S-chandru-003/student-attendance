@echo off
echo Starting College Attendance System...
echo.

echo Creating database...
mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS Classroom_db;"

echo Starting Backend (Spring Boot)...
start "Backend" cmd /k "cd spring-app && mvnw.cmd spring-boot:run"

echo Waiting for backend to start...
timeout /t 15

echo Starting Frontend (React)...
start "Frontend" cmd /k "cd react-app && npm start"

echo.
echo System is starting up...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
pause