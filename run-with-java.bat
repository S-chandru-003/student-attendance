@echo off
echo Starting Spring Boot with Java directly...
cd spring-app

echo Compiling Java files...
javac -cp "target\classes;src\main\resources" -d target\classes src\main\java\com\example\*.java src\main\java\com\example\*\*.java

if %errorlevel% neq 0 (
    echo Compilation failed. Using Maven wrapper instead...
    mvnw.cmd spring-boot:run
) else (
    echo Running Spring Boot application...
    java -cp "target\classes" com.example.Application
)

pause