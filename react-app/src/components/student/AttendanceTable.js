import React from 'react';

function AttendanceTable({ classes, attendance, calculateAttendancePercentage }) {
  return (
    <div>
      <h3>Attendance Record</h3>
      {classes.map(cls => (
        <div key={cls.id} className="card mb-3">
          <div className="card-header">
            <h5>{cls.name} - {cls.subject}</h5>
            <span className="badge bg-primary">
              Attendance: {calculateAttendancePercentage(cls.id)}%
            </span>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-sm">
                <thead>
                  <tr><th>Date</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {attendance
                    .filter(a => a.classEntity.id === cls.id)
                    .map(a => (
                      <tr key={a.id}>
                        <td>{a.date}</td>
                        <td>
                          <span className={`badge ${a.present ? 'bg-success' : 'bg-danger'}`}>
                            {a.present ? 'Present' : 'Absent'}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AttendanceTable;