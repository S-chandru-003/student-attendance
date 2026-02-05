import React from 'react';

function GradesTable({ classes, getClassGrades }) {
  return (
    <div>
      <h3>Grades</h3>
      {classes.map(cls => (
        <div key={cls.id} className="card mb-3">
          <div className="card-header">
            <h5>{cls.name} - {cls.subject}</h5>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-sm">
                <thead>
                  <tr><th>Exam Type</th><th>Marks</th><th>Max Marks</th><th>Percentage</th></tr>
                </thead>
                <tbody>
                  {getClassGrades(cls.id).map(grade => (
                    <tr key={grade.id}>
                      <td>{grade.examType}</td>
                      <td>{grade.marks}</td>
                      <td>{grade.maxMarks}</td>
                      <td>{((grade.marks / grade.maxMarks) * 100).toFixed(1)}%</td>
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

export default GradesTable;