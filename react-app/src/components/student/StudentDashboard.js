import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/api';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import ClassCard from './ClassCard';
import AttendanceTable from './AttendanceTable';
import GradesTable from './GradesTable';
import UserProfile from '../common/UserProfile';

function StudentDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('classes');
  const [classes, setClasses] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStudentData();
  }, []);

  const loadStudentData = async () => {
    setLoading(true);
    try {
      const [classesRes, attendanceRes, gradesRes] = await Promise.all([
        studentService.getStudentClasses(user.id),
        studentService.getStudentAttendance(user.id),
        studentService.getStudentGrades(user.id)
      ]);
      setClasses(classesRes.data);
      setAttendance(attendanceRes.data);
      setGrades(gradesRes.data);
    } catch (error) {
      console.error('Error loading student data:', error);
      alert('Error loading data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const calculateAttendancePercentage = (classId) => {
    const classAttendance = attendance.filter(a => a.classEntity.id === classId);
    if (classAttendance.length === 0) return 0;
    const presentCount = classAttendance.filter(a => a.present).length;
    return ((presentCount / classAttendance.length) * 100).toFixed(1);
  };

  const getClassGrades = (classId) => {
    return grades.filter(g => g.classEntity.id === classId);
  };

  const menuItems = [
    { key: 'classes', label: 'My Classes' },
    { key: 'attendance', label: 'Attendance' },
    { key: 'grades', label: 'Grades' },
    { key: 'summary', label: 'Summary' },
    { key: 'profile', label: 'My Profile' }
  ];

  const profileStats = [
    { value: classes.length, label: 'Enrolled Classes', color: 'primary' },
    { value: grades.length, label: 'Total Exams', color: 'success' },
    { value: attendance.length, label: 'Attendance Records', color: 'info' }
  ];

  return (
    <div className="container-fluid">
      <Navbar 
        user={user} 
        role="STUDENT" 
        onRefresh={loadStudentData} 
        onLogout={onLogout} 
        loading={loading} 
      />

      <div className="row mt-3">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          menuItems={menuItems} 
        />

        <div className="col-md-9">
          {activeTab === 'classes' && (
            <div>
              <h3>My Classes</h3>
              <div className="row">
                {classes.map(cls => (
                  <ClassCard 
                    key={cls.id} 
                    cls={cls} 
                    attendancePercentage={calculateAttendancePercentage(cls.id)} 
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'attendance' && (
            <AttendanceTable 
              classes={classes} 
              attendance={attendance} 
              calculateAttendancePercentage={calculateAttendancePercentage} 
            />
          )}

          {activeTab === 'grades' && (
            <GradesTable 
              classes={classes} 
              getClassGrades={getClassGrades} 
            />
          )}

          {activeTab === 'summary' && (
            <div>
              <h3>Academic Summary</h3>
              <div className="row">
                <div className="col-md-6">
                  <div className="card">
                    <div className="card-header">
                      <h5>Overall Attendance</h5>
                    </div>
                    <div className="card-body">
                      {classes.map(cls => {
                        const percentage = calculateAttendancePercentage(cls.id);
                        return (
                          <div key={cls.id} className="mb-2">
                            <div className="d-flex justify-content-between">
                              <span>{cls.name}</span>
                              <span>{percentage}%</span>
                            </div>
                            <div className="progress">
                              <div className={`progress-bar ${percentage >= 75 ? 'bg-success' : percentage >= 50 ? 'bg-warning' : 'bg-danger'}`} 
                                   style={{width: `${percentage}%`}}></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card">
                    <div className="card-header">
                      <h5>Grade Summary</h5>
                    </div>
                    <div className="card-body">
                      {classes.map(cls => {
                        const classGrades = getClassGrades(cls.id);
                        const avgGrade = classGrades.length > 0 
                          ? classGrades.reduce((sum, g) => sum + (g.marks / g.maxMarks * 100), 0) / classGrades.length
                          : 0;
                        return (
                          <div key={cls.id} className="mb-2">
                            <div className="d-flex justify-content-between">
                              <span>{cls.name}</span>
                              <span>{avgGrade.toFixed(1)}%</span>
                            </div>
                            <small className="text-muted">{classGrades.length} exams</small>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <UserProfile 
              user={user} 
              role="Student" 
              stats={profileStats} 
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;