import React from 'react';

function UserProfile({ user, role, stats }) {
  const getRoleColor = () => {
    switch(role) {
      case 'ADMIN': return 'dark';
      case 'TEACHER': return 'primary';
      case 'STUDENT': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div>
      <h3>{role} Profile</h3>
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
                    <td><span className={`badge bg-${getRoleColor()}`}>{user.role}</span></td>
                  </tr>
                  <tr>
                    <td><strong>ID:</strong></td>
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
              <h5>Statistics</h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                {stats.map((stat, index) => (
                  <div key={index} className="col-md-4">
                    <h4 className={`text-${stat.color}`}>{stat.value}</h4>
                    <small>{stat.label}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;