import React, { useState } from 'react';
import { authService } from '../services/api';

function LoginForm({ selectedRole, onLogin, onBack }) {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(
        credentials.username, 
        credentials.password, 
        selectedRole
      );
      
      const user = response.data;
      onLogin(user, selectedRole);
    } catch (error) {
      console.error('Login error:', error);
      if (error.response?.status === 400) {
        setError(`Invalid credentials for ${selectedRole} role`);
      } else {
        setError('Login failed. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = () => {
    switch(selectedRole) {
      case 'ADMIN': return 'dark';
      case 'TEACHER': return 'primary';
      case 'STUDENT': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card">
            <div className="card-header text-center">
              <h4>Login as {selectedRole}</h4>
              <span className={`badge bg-${getRoleColor()}`}>{selectedRole}</span>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    value={credentials.username}
                    onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                    required
                    disabled={loading}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={credentials.password}
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    required
                    disabled={loading}
                  />
                </div>
                
                <div className="d-grid gap-2">
                  <button 
                    type="submit" 
                    className={`btn btn-${getRoleColor()}`}
                    disabled={loading}
                  >
                    {loading ? 'Logging in...' : 'Login'}
                  </button>
                  
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary"
                    onClick={onBack}
                    disabled={loading}
                  >
                    Back to Role Selection
                  </button>
                </div>
              </form>
              
              <div className="mt-3">
                <small className="text-muted">
                  Enter your username and password from the database
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;