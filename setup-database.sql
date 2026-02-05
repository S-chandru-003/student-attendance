-- College Attendance Management System Database Setup
-- Run this script in MySQL to create the database

CREATE DATABASE IF NOT EXISTS Project;
USE Project;

-- Grant permissions (if needed)
GRANT ALL PRIVILEGES ON Project.* TO 'root'@'localhost';
FLUSH PRIVILEGES;

-- Tables will be auto-created by Spring Boot JPA
-- Sample data will be inserted automatically on first run

SELECT 'Database Project created successfully!' as Status;