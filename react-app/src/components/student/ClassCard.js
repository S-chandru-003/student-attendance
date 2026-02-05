import React from 'react';

function ClassCard({ cls, attendancePercentage }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">{cls.name}</h5>
          <p className="card-text">{cls.subject}</p>
          <p className="card-text">Teacher: {cls.teacher?.name}</p>
          <div className="progress mb-2">
            <div className="progress-bar" style={{width: `${attendancePercentage}%`}}>
              {attendancePercentage}% Attendance
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClassCard;