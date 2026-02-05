@echo off
echo Testing Frontend-Backend Connection...
echo.

echo Testing Backend API endpoints:
echo.

curl -X GET http://localhost:8080/api/admin/users 2>nul
if %errorlevel% == 0 (
    echo ✓ Backend is running on http://localhost:8080
) else (
    echo ✗ Backend is not responding. Please start the backend first.
)

echo.
echo Testing Frontend:
curl -X GET http://localhost:3000 2>nul
if %errorlevel% == 0 (
    echo ✓ Frontend is running on http://localhost:3000
) else (
    echo ✗ Frontend is not responding. Please start the frontend first.
)

echo.
pause