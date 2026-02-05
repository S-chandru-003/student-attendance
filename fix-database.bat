@echo off
echo Fixing database connection...

echo Creating Classroom_db database...
mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS Classroom_db;"

echo Database created successfully!
echo.
echo Now start the backend with: run-backend.bat
pause