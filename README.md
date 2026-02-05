# React + Spring Boot College Attendance System

## Prerequisites
- Node.js (v16 or higher)
- Java 17 or higher
- MySQL Server

## Quick Start (Recommended)
1. **Setup Database:** Run `setup-database.sql` in MySQL
2. **Start System:** Double-click `start-system.bat`
3. **Access Application:** Open http://localhost:3000

## Manual Setup

### Database Setup
1. Install MySQL Server
2. Create database:
```sql
CREATE DATABASE Project;
```
3. MySQL credentials (configured in application.properties):
   - Username: root
   - Password: root
   - Database: Project

## React App Setup
```bash
cd react-app
npm install
npm start
```
The React app will run on http://localhost:3000

## Spring Boot App Setup

**Option 1: Using Maven Wrapper (Recommended)**
```bash
cd spring-app
mvnw.cmd spring-boot:run
```

**Option 2: Using Batch File**
Double-click `run-backend.bat`

**Option 3: Install Maven**
Double-click `install-maven.bat` then use:
```bash
cd spring-app
mvn spring-boot:run
```

**Option 4: Alternative Java Method**
Double-click `run-with-java.bat`

The Spring Boot app will run on http://localhost:8080

## Login System
Simplified login with 3 buttons:
- **Administrator**: Manage users and classes
- **Teacher**: Mark attendance and add grades
- **Student**: View attendance and grades

## Features
- No authentication required - direct access via user type buttons
- MySQL database integration
- Fully functional frontend with all CRUD operations
- Real-time data persistence

## API Endpoints
- Admin: `/api/admin/*`
- Teacher: `/api/teacher/*`
- Student: `/api/student/*`

## Testing Connection
Run `test-connection.bat` to verify both servers are running.

## Troubleshooting
- **Backend not starting:** Ensure MySQL is running and database 'Project' exists
- **Frontend errors:** Run `npm install` in react-app folder
- **Connection issues:** Check if ports 3000 and 8080 are available
- **Database errors:** Verify MySQL credentials in application.properties

## Database Schema
Tables are auto-created by Spring Boot JPA:
- users (id, username, password, name, email, role)
- classes (id, name, subject, teacher_id)
- class_students (class_id, student_id)
- attendance (id, student_id, class_id, date, present)
- grades (id, student_id, class_id, exam_type, marks, max_marks)

## Default Users
System creates these users automatically:
- **Admin:** ID=1, Name="Administrator"
- **Teacher:** ID=2, Name="John Smith"
- **Students:** ID=3,4 Names="Alice Johnson", "Bob Wilson"