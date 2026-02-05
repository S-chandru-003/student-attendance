CREATE DATABASE IF NOT EXISTS Classroom_db;
USE Classroom_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'TEACHER', 'STUDENT') NOT NULL
);

-- Create classes table
CREATE TABLE IF NOT EXISTS classes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    teacher_id BIGINT,
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- Create class_students junction table
CREATE TABLE IF NOT EXISTS class_students (
    class_id BIGINT,
    student_id BIGINT,
    PRIMARY KEY (class_id, student_id),
    FOREIGN KEY (class_id) REFERENCES classes(id),
    FOREIGN KEY (student_id) REFERENCES users(id)
);

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    class_id BIGINT NOT NULL,
    date DATE NOT NULL,
    present BOOLEAN NOT NULL,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (class_id) REFERENCES classes(id)
);

-- Create grades table
CREATE TABLE IF NOT EXISTS grades (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    class_id BIGINT NOT NULL,
    exam_type VARCHAR(255) NOT NULL,
    marks DOUBLE NOT NULL,
    max_marks DOUBLE NOT NULL,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (class_id) REFERENCES classes(id)
);

-- Insert default users
INSERT IGNORE INTO users (id, username, password, name, email, role) VALUES
(1, 'admin', 'admin123', 'Administrator', 'admin@college.edu', 'ADMIN'),
(2, 'teacher1', 'teacher123', 'John Smith', 'john@college.edu', 'TEACHER'),
(3, 'student1', 'student123', 'Alice Johnson', 'alice@college.edu', 'STUDENT'),
(4, 'student2', 'student123', 'Bob Wilson', 'bob@college.edu', 'STUDENT');

-- Insert default classes
INSERT IGNORE INTO classes (id, name, subject, teacher_id) VALUES
(1, 'Math 101', 'Mathematics', 2),
(2, 'Physics 101', 'Physics', 2);

-- Assign students to classes
INSERT IGNORE INTO class_students (class_id, student_id) VALUES
(1, 3), (1, 4), (2, 3);