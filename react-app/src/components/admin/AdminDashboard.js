import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/api';

function AdminDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [newUser, setNewUser] = useState({ username: '', password: '', name: '', email: '', role: 'STUDENT' });
  const [newClass, setNewClass] = useState({ name: '', subject: '', teacher: null });
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      console.log('Loading data...');
      const [usersRes, classesRes, teachersRes, studentsRes] = await Promise.all([
        adminService.getAllUsers(),
        adminService.getAllClasses(),
        adminService.getTeachers(),
        adminService.getStudents()
      ]);
      console.log('Data loaded:', { users: usersRes.data, classes: classesRes.data });
      setUsers(usersRes.data);
      setClasses(classesRes.data);
      setTeachers(teachersRes.data);
      setStudents(studentsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      console.error('Error response:', error.response?.data);
      alert(`Error loading data: ${error.response?.data?.message || error.message}`);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    console.log('Creating user:', newUser);
    try {
      const response = await adminService.createUser(newUser);
      console.log('User created:', response.data);
      setNewUser({ username: '', password: '', name: '', email: '', role: 'STUDENT' });
      loadData();
      alert('User created successfully!');
    } catch (error) {
      console.error('Error creating user:', error);
      console.error('Error response:', error.response?.data);
      alert(`Error creating user: ${error.response?.data?.message || error.message}`);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      await adminService.updateUser(editingUser.id, editingUser);
      setEditingUser(null);
      loadData();
      alert('User updated successfully!');
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Error updating user');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminService.deleteUser(userId);
        loadData();
        alert('User deleted successfully!');
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
      }
    }
  };

  const handleAssignStudent = async (classId, studentId) => {
    try {
      await adminService.assignStudent(classId, studentId);
      loadData();
      alert('Student assigned to class!');
    } catch (error) {
      console.error('Error assigning student:', error);
      alert('Error assigning student');
    }
  };

  const handleRemoveStudent = async (classId, studentId) => {
    try {
      await adminService.removeStudent(classId, studentId);
      loadData();
      alert('Student removed from class!');
    } catch (error) {
      console.error('Error removing student:', error);
      alert('Error removing student');
    }
  };

  const handleCreateClass = async (e) => {
    e.preventDefault();
    try {
      const teacherId = newClass.teacher?.id || null;
      await adminService.createClass(newClass.name, newClass.subject, teacherId);
      setNewClass({ name: '', subject: '', teacher: null });
      loadData();
    } catch (error) {
      console.error('Error creating class:', error);
    }
  };

  return (
    <div className="container-fluid">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand">Admin Dashboard - {user.name}</span>
          <div>
            <button className="btn btn-outline-info me-2" onClick={async () => {
              console.log('Testing connection to http://127.0.0.1:8080/api/admin/users');
              try {
                const response = await fetch('http://127.0.0.1:8080/api/admin/users');
                if (response.ok) {
                  const data = await response.json();
                  console.log('Connection successful:', data);
                  alert(`Backend connected! Found ${data.length} users`);
                } else {
                  console.error('Response not OK:', response.status);
                  alert(`Backend error: ${response.status} ${response.statusText}`);
                }
              } catch (err) {
                console.error('Connection failed:', err);
                alert(`Connection failed: ${err.message}. Is backend running on port 8080?`);
              }
            }}>Test Connection</button>
            <button className="btn btn-outline-light" onClick={onLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="row mt-3">
        <div className="col-md-3">
          <div className="list-group">
            <button className={`list-group-item list-group-item-action ${activeTab === 'users' ? 'active' : ''}`}
                    onClick={() => setActiveTab('users')}>Manage Users</button>
            <button className={`list-group-item list-group-item-action ${activeTab === 'classes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('classes')}>Manage Classes</button>
            <button className={`list-group-item list-group-item-action ${activeTab === 'assignments' ? 'active' : ''}`}
                    onClick={() => setActiveTab('assignments')}>Class Assignments</button>
            <button className={`list-group-item list-group-item-action ${activeTab === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab('profile')}>My Profile</button>
          </div>
        </div>

        <div className="col-md-9">
          {activeTab === 'users' && (
            <div>
              <h3>User Management</h3>
              <div className="row">
                <div className="col-md-6">
                  <h5>Create New User</h5>
                  <form onSubmit={handleCreateUser}>
                    <div className="mb-2">
                      <input type="text" className="form-control" placeholder="Username"
                             value={newUser.username} onChange={(e) => setNewUser({...newUser, username: e.target.value})} required />
                    </div>
                    <div className="mb-2">
                      <input type="password" className="form-control" placeholder="Password"
                             value={newUser.password} onChange={(e) => setNewUser({...newUser, password: e.target.value})} required />
                    </div>
                    <div className="mb-2">
                      <input type="text" className="form-control" placeholder="Full Name"
                             value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} required />
                    </div>
                    <div className="mb-2">
                      <input type="email" className="form-control" placeholder="Email"
                             value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} required />
                    </div>
                    <div className="mb-2">
                      <select className="form-control" value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value})}>
                        <option value="STUDENT">Student</option>
                        <option value="TEACHER">Teacher</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </div>
                    <button type="submit" className="btn btn-primary">Create User</button>
                  </form>
                </div>
                <div className="col-md-6">
                  <h5>All Users</h5>
                  <div className="table-responsive">
                    <table className="table table-sm">
                      <thead>
                        <tr><th>Name</th><th>Username</th><th>Role</th><th>Actions</th></tr>
                      </thead>
                      <tbody>
                        {users.map(user => (
                          <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.username}</td>
                            <td>{user.role}</td>
                            <td>
                              <button className="btn btn-sm btn-warning me-1" 
                                      onClick={() => setEditingUser(user)}>Edit</button>
                              <button className="btn btn-sm btn-danger" 
                                      onClick={() => handleDeleteUser(user.id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {editingUser && (
                    <div className="mt-3">
                      <h6>Edit User</h6>
                      <form onSubmit={handleUpdateUser}>
                        <div className="row">
                          <div className="col-md-3">
                            <input type="text" className="form-control" value={editingUser.name}
                                   onChange={(e) => setEditingUser({...editingUser, name: e.target.value})} />
                          </div>
                          <div className="col-md-3">
                            <input type="text" className="form-control" value={editingUser.username}
                                   onChange={(e) => setEditingUser({...editingUser, username: e.target.value})} />
                          </div>
                          <div className="col-md-2">
                            <select className="form-control" value={editingUser.role}
                                    onChange={(e) => setEditingUser({...editingUser, role: e.target.value})}>
                              <option value="STUDENT">Student</option>
                              <option value="TEACHER">Teacher</option>
                              <option value="ADMIN">Admin</option>
                            </select>
                          </div>
                          <div className="col-md-4">
                            <button type="submit" className="btn btn-success me-2">Update</button>
                            <button type="button" className="btn btn-secondary" 
                                    onClick={() => setEditingUser(null)}>Cancel</button>
                          </div>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'classes' && (
            <div>
              <h3>Class Management</h3>
              <div className="row">
                <div className="col-md-6">
                  <h5>Create New Class</h5>
                  <form onSubmit={handleCreateClass}>
                    <div className="mb-2">
                      <input type="text" className="form-control" placeholder="Class Name"
                             value={newClass.name} onChange={(e) => setNewClass({...newClass, name: e.target.value})} required />
                    </div>
                    <div className="mb-2">
                      <input type="text" className="form-control" placeholder="Subject"
                             value={newClass.subject} onChange={(e) => setNewClass({...newClass, subject: e.target.value})} required />
                    </div>
                    <div className="mb-2">
                      <select className="form-control" onChange={(e) => setNewClass({...newClass, teacher: {id: e.target.value}})}>
                        <option value="">Select Teacher</option>
                        {teachers.map(teacher => (
                          <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="btn btn-primary">Create Class</button>
                  </form>
                </div>
                <div className="col-md-6">
                  <h5>All Classes</h5>
                  <div className="table-responsive">
                    <table className="table table-sm">
                      <thead>
                        <tr><th>Class</th><th>Subject</th><th>Teacher</th><th>Students</th></tr>
                      </thead>
                      <tbody>
                        {classes.map(cls => (
                          <tr key={cls.id}>
                            <td>{cls.name}</td>
                            <td>{cls.subject}</td>
                            <td>{cls.teacher?.name || 'No Teacher'}</td>
                            <td>{cls.students?.length || 0} students</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'assignments' && (
            <div>
              <h3>Class Assignments</h3>
              <div className="row">
                {classes.map(cls => (
                  <div key={cls.id} className="col-md-6 mb-4">
                    <div className="card">
                      <div className="card-header">
                        <h6>{cls.name} - {cls.subject}</h6>
                        <small>Teacher: {cls.teacher?.name || 'No Teacher'}</small>
                      </div>
                      <div className="card-body">
                        <h6>Enrolled Students ({cls.students?.length || 0})</h6>
                        <div className="mb-2" style={{maxHeight: '150px', overflowY: 'auto'}}>
                          {cls.students?.map(student => (
                            <div key={student.id} className="d-flex justify-content-between align-items-center mb-1">
                              <small>{student.name}</small>
                              <button className="btn btn-sm btn-outline-danger" 
                                      onClick={() => handleRemoveStudent(cls.id, student.id)}>Remove</button>
                            </div>
                          )) || <small className="text-muted">No students enrolled</small>}
                        </div>
                        
                        <div className="mt-3">
                          <h6>Add Student</h6>
                          <div className="d-flex">
                            <select className="form-control me-2" id={`student-select-${cls.id}`}>
                              <option value="">Select Student</option>
                              {students.filter(s => !cls.students?.find(cs => cs.id === s.id)).map(student => (
                                <option key={student.id} value={student.id}>{student.name}</option>
                              ))}
                            </select>
                            <button className="btn btn-sm btn-primary" 
                                    onClick={() => {
                                      const select = document.getElementById(`student-select-${cls.id}`);
                                      if (select.value) {
                                        handleAssignStudent(cls.id, select.value);
                                        select.value = '';
                                      }
                                    }}>Add</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h3>Administrator Profile</h3>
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
                            <td><span className="badge bg-dark">{user.role}</span></td>
                          </tr>
                          <tr>
                            <td><strong>User ID:</strong></td>
                            <td>{user.id}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card">
                    <div className="card-header">
                      <h5>System Statistics</h5>
                    </div>
                    <div className="card-body">
                      <div className="row text-center">
                        <div className="col-md-4">
                          <h4 className="text-primary">{users.length}</h4>
                          <small>Total Users</small>
                        </div>
                        <div className="col-md-4">
                          <h4 className="text-success">{classes.length}</h4>
                          <small>Total Classes</small>
                        </div>
                        <div className="col-md-4">
                          <h4 className="text-info">{teachers.length}</h4>
                          <small>Teachers</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;