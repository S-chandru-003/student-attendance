import React, { useState, useEffect } from 'react';
import { teacherService } from '../../services/api';

function TeacherDashboard({ user, onLogout }) {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);
  const [activeSection, setActiveSection] = useState('students');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [examData, setExamData] = useState({ name: '', maxMarks: '' });
  const [studentGrades, setStudentGrades] = useState({});
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [gradeRecords, setGradeRecords] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadTeacherClasses();
  }, []);

  const loadTeacherClasses = async () => {
    try {
      const response = await teacherService.getTeacherClasses(user.id);
      setClasses(response.data);
    } catch (error) {
      console.error('Error loading classes:', error);
    }
  };

  const loadClassStudents = async (classId) => {
    try {
      const response = await teacherService.getClassStudents(classId);
      setStudents(response.data);
    } catch (error) {
      console.error('Error loading students:', error);
    }
  };

  const loadAttendanceRecords = async (classId) => {
    try {
      const response = await teacherService.getClassAttendance(classId);
      setAttendanceRecords(response.data);
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
  };

  const loadGradeRecords = async (classId) => {
    try {
      const response = await teacherService.getClassGrades(classId);
      setGradeRecords(response.data);
    } catch (error) {
      console.error('Error loading grades:', error);
    }
  };

  const handleClassSelect = (cls) => {
    setSelectedClass(cls);
    setActiveSection('students');
    loadClassStudents(cls.id);
    loadAttendanceRecords(cls.id);
    loadGradeRecords(cls.id);
  };

  const markAttendance = async (student, present) => {
    try {
      await teacherService.markAttendance(student.id, selectedClass.id, attendanceDate, present);
      alert(`${student.name} marked as ${present ? 'Present' : 'Absent'}`);
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
  };

  const handleGradeChange = (studentId, marks) => {
    setStudentGrades(prev => ({
      ...prev,
      [studentId]: marks
    }));
  };

  const submitGrades = async () => {
    if (!examData.name || !examData.maxMarks) {
      alert('Please enter exam name and max marks');
      return;
    }

    try {
      for (const [studentId, marks] of Object.entries(studentGrades)) {
        if (marks && marks !== '') {
          await teacherService.addGrade(
            parseInt(studentId),
            selectedClass.id,
            examData.name,
            parseFloat(marks),
            parseFloat(examData.maxMarks)
          );
        }
      }
      alert('Grades submitted successfully!');
      setExamData({ name: '', maxMarks: '' });
      setStudentGrades({});
    } catch (error) {
      console.error('Error submitting grades:', error);
    }
  };

  return (
    <div className="container-fluid">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand">Teacher Dashboard - {user.name}</span>
          <button className="btn btn-outline-light" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <div className="row mt-3">
        {!selectedClass ? (
          <div className="col-12">
            <h3>Select a Class</h3>
            <div className="row">
              {classes.map(cls => (
                <div key={cls.id} className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">{cls.name}</h5>
                      <p className="card-text">{cls.subject}</p>
                      <p className="text-muted">Students: {cls.students?.length || 0}</p>
                      <button className="btn btn-primary" onClick={() => handleClassSelect(cls)}>
                        Select Class
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="col-md-3">
              <div className="card">
                <div className="card-header">
                  <h6>{selectedClass.name}</h6>
                  <small className="text-muted">{selectedClass.subject}</small>
                </div>
                <div className="list-group list-group-flush">
                  <button className={`list-group-item list-group-item-action ${activeSection === 'students' ? 'active' : ''}`}
                          onClick={() => setActiveSection('students')}>Students List</button>
                  <button className={`list-group-item list-group-item-action ${activeSection === 'attendance' ? 'active' : ''}`}
                          onClick={() => setActiveSection('attendance')}>Mark Attendance</button>
                  <button className={`list-group-item list-group-item-action ${activeSection === 'grades' ? 'active' : ''}`}
                          onClick={() => setActiveSection('grades')}>Add Grades</button>
                  <button className={`list-group-item list-group-item-action ${activeSection === 'viewAttendance' ? 'active' : ''}`}
                          onClick={() => setActiveSection('viewAttendance')}>View Attendance</button>
                  <button className={`list-group-item list-group-item-action ${activeSection === 'viewGrades' ? 'active' : ''}`}
                          onClick={() => setActiveSection('viewGrades')}>View Grades</button>
                  <button className={`list-group-item list-group-item-action ${activeSection === 'profile' ? 'active' : ''}`}
                          onClick={() => setActiveSection('profile')}>My Profile</button>
                </div>
                <div className="card-footer">
                  <button className="btn btn-secondary btn-sm" onClick={() => setSelectedClass(null)}>
                    ← Back to Classes
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-9">
              {activeSection === 'students' && (
                <div>
                  <h4>Students in {selectedClass.name}</h4>
                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr><th>#</th><th>Student Name</th><th>Email</th></tr>
                      </thead>
                      <tbody>
                        {students.map((student, index) => (
                          <tr key={student.id}>
                            <td>{index + 1}</td>
                            <td>{student.name}</td>
                            <td>{student.email || 'N/A'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeSection === 'attendance' && (
                <div>
                  <h4>Mark Attendance - {selectedClass.name}</h4>
                  <div className="mb-3">
                    <label className="form-label">Date:</label>
                    <input type="date" className="form-control" style={{width: '200px'}}
                           value={attendanceDate} onChange={(e) => setAttendanceDate(e.target.value)} />
                  </div>
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr><th>Student Name</th><th>Mark Attendance</th></tr>
                      </thead>
                      <tbody>
                        {students.map(student => (
                          <tr key={student.id}>
                            <td>{student.name}</td>
                            <td>
                              <button className="btn btn-success btn-sm me-2" 
                                      onClick={() => markAttendance(student, true)}>
                                Present
                              </button>
                              <button className="btn btn-danger btn-sm" 
                                      onClick={() => markAttendance(student, false)}>
                                Absent
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeSection === 'grades' && (
                <div>
                  <h4>Add Grades - {selectedClass.name}</h4>
                  
                  <div className="card mb-4">
                    <div className="card-header">
                      <h6>Create Exam</h6>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-6">
                          <input type="text" className="form-control" placeholder="Exam Name (e.g., Midterm, Quiz 1)"
                                 value={examData.name} onChange={(e) => setExamData({...examData, name: e.target.value})} />
                        </div>
                        <div className="col-md-3">
                          <input type="number" className="form-control" placeholder="Max Marks"
                                 value={examData.maxMarks} onChange={(e) => setExamData({...examData, maxMarks: e.target.value})} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Student Name</th>
                          <th>Marks Obtained</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map(student => (
                          <tr key={student.id}>
                            <td>{student.name}</td>
                            <td>
                              <input 
                                type="number" 
                                className="form-control" 
                                style={{width: '120px'}}
                                placeholder="0"
                                min="0"
                                max={examData.maxMarks || 100}
                                value={studentGrades[student.id] || ''}
                                onChange={(e) => handleGradeChange(student.id, e.target.value)}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-3">
                    <button className="btn btn-success" onClick={submitGrades}>
                      Submit All Grades
                    </button>
                  </div>
                </div>
              )}

              {activeSection === 'viewAttendance' && (
                <div>
                  <h4>Attendance Records - {selectedClass.name}</h4>
                  <div className="mb-3">
                    <label className="form-label">Filter by Date:</label>
                    <input type="date" className="form-control" style={{width: '200px'}}
                           value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
                  </div>
                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr><th>Student</th><th>Date</th><th>Status</th></tr>
                      </thead>
                      <tbody>
                        {attendanceRecords
                          .filter(record => !selectedDate || record.date === selectedDate)
                          .map(record => (
                          <tr key={`${record.student.id}-${record.date}`}>
                            <td>{record.student.name}</td>
                            <td>{record.date}</td>
                            <td>
                              <span className={`badge ${record.present ? 'bg-success' : 'bg-danger'}`}>
                                {record.present ? 'Present' : 'Absent'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeSection === 'viewGrades' && (
                <div>
                  <h4>Grade Records - {selectedClass.name}</h4>
                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr><th>Student</th><th>Exam</th><th>Marks</th><th>Max Marks</th><th>Percentage</th><th>Actions</th></tr>
                      </thead>
                      <tbody>
                        {gradeRecords.map(grade => (
                          <tr key={grade.id}>
                            <td>{grade.student.name}</td>
                            <td>{grade.examType}</td>
                            <td>{grade.marks}</td>
                            <td>{grade.maxMarks}</td>
                            <td>{((grade.marks / grade.maxMarks) * 100).toFixed(1)}%</td>
                            <td>
                              <button className="btn btn-sm btn-warning me-1" 
                                      onClick={() => {
                                        const newMarks = prompt('Enter new marks:', grade.marks);
                                        if (newMarks) {
                                          teacherService.updateGrade(grade.id, grade.examType, parseFloat(newMarks), grade.maxMarks)
                                            .then(() => {
                                              loadGradeRecords(selectedClass.id);
                                              alert('Grade updated!');
                                            });
                                        }
                                      }}>Edit</button>
                              <button className="btn btn-sm btn-danger" 
                                      onClick={() => {
                                        if (window.confirm('Delete this grade?')) {
                                          teacherService.deleteGrade(grade.id)
                                            .then(() => {
                                              loadGradeRecords(selectedClass.id);
                                              alert('Grade deleted!');
                                            });
                                        }
                                      }}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeSection === 'profile' && (
                <div>
                  <h4>Teacher Profile</h4>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="card">
                        <div className="card-header">
                          <h5>Personal Information</h5>
                        </div>
                        <div className="card-body">
                          <table className="table table-borderless">
                            <tbody>
                              <tr>
                                <td><strong>Name:</strong></td>
                                <td>{user.name}</td>
                              </tr>
                              <tr>
                                <td><strong>Username:</strong></td>
                                <td>{user.username}</td>
                              </tr>
                              <tr>
                                <td><strong>Email:</strong></td>
                                <td>{user.email || 'Not provided'}</td>
                              </tr>
                              <tr>
                                <td><strong>Role:</strong></td>
                                <td><span className="badge bg-primary">{user.role}</span></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="card">
                        <div className="card-header">
                          <h5>Teaching Statistics</h5>
                        </div>
                        <div className="card-body">
                          <div className="row text-center">
                            <div className="col-md-6">
                              <h4 className="text-primary">{classes.length}</h4>
                              <small>Classes Teaching</small>
                            </div>
                            <div className="col-md-6">
                              <h4 className="text-success">{classes.reduce((total, cls) => total + (cls.students?.length || 0), 0)}</h4>
                              <small>Total Students</small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default TeacherDashboard;