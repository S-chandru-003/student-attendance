@echo off
echo Checking if backend is running...
netstat -an | findstr :8080
if %errorlevel%==0 (
    echo Backend is running on port 8080
) else (
    echo Backend is NOT running on port 8080
    echo Starting backend now...
    cd spring-app
    start "Backend" mvnw.cmd spring-boot:run
)
pause