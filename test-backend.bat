@echo off
echo Testing backend connection...
curl -X GET http://localhost:8080/api/admin/users
echo.
echo If you see JSON data above, backend is working!
pause