import React from 'react';

function Navbar({ user, role, onRefresh, onLogout, loading }) {
  const getRoleColor = () => {
    switch(role) {
      case 'ADMIN': return 'dark';
      case 'TEACHER': return 'primary';
      case 'STUDENT': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark bg-${getRoleColor()}`}>
      <div className="container-fluid">
        <span className="navbar-brand">{role} Dashboard - {user.name}</span>
        <div>
          {onRefresh && (
            <button className="btn btn-outline-light me-2" onClick={onRefresh} disabled={loading}>
              {loading ? 'Loading...' : 'Refresh'}
            </button>
          )}
          <button className="btn btn-outline-light" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;