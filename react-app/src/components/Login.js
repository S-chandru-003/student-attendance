import React, { useState } from 'react';
import LoginForm from './LoginForm';

function Login({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleBackToRoles = () => {
    setSelectedRole(null);
  };

  if (selectedRole) {
    return (
      <LoginForm 
        selectedRole={selectedRole} 
        onLogin={onLogin} 
        onBack={handleBackToRoles} 
      />
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header text-center">
              <h3>College Attendance System</h3>
              <p className="mb-0">Select your user type to continue</p>
            </div>
            <div className="card-body">
              <div className="d-grid gap-3">
                <button 
                  className="btn btn-dark btn-lg" 
                  onClick={() => handleRoleSelect('ADMIN')}
                >
                  <i className="fas fa-user-shield me-2"></i>
                  Administrator
                </button>
                
                <button 
                  className="btn btn-primary btn-lg" 
                  onClick={() => handleRoleSelect('TEACHER')}
                >
                  <i className="fas fa-chalkboard-teacher me-2"></i>
                  Teacher
                </button>
                
                <button 
                  className="btn btn-success btn-lg" 
                  onClick={() => handleRoleSelect('STUDENT')}
                >
                  <i className="fas fa-user-graduate me-2"></i>
                  Student
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;