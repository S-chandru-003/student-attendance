@echo off
echo Testing Spring Boot build...
cd spring-app
mvnw.cmd clean compile
if %errorlevel% == 0 (
    echo Build successful!
) else (
    echo Build failed!
)
pause