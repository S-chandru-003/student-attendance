@echo off
echo Starting College Attendance Management System...
echo.

echo 1. Starting Spring Boot Backend...
start "Backend Server" cmd /k "cd spring-app && mvnw.cmd spring-boot:run"

echo 2. Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo 3. Starting React Frontend...
start "Frontend Server" cmd /k "cd react-app && npm start"

echo.
echo System is starting up...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul