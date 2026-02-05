@echo off
echo Installing Maven...
echo.

echo Downloading Maven 3.9.5...
powershell -Command "Invoke-WebRequest -Uri 'https://archive.apache.org/dist/maven/maven-3/3.9.5/binaries/apache-maven-3.9.5-bin.zip' -OutFile 'maven.zip'"

echo Extracting Maven...
powershell -Command "Expand-Archive -Path 'maven.zip' -DestinationPath 'C:\' -Force"

echo Setting up Maven...
setx MAVEN_HOME "C:\apache-maven-3.9.5"
setx PATH "%PATH%;C:\apache-maven-3.9.5\bin"

echo Cleaning up...
del maven.zip

echo.
echo Maven installed successfully!
echo Please restart your command prompt and try again.
echo.
pause