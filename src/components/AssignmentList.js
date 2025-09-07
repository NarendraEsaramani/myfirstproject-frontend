import React, { useEffect, useState } from "react";

const ASSIGNMENT_URL = "https://myfirstproject-backend.onrender.com/api/assignments";

function AssignmentList() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    fetch(ASSIGNMENT_URL)
      .then(res => res.json())
      .then(data => setAssignments(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h2>Assignments</h2>
      {assignments.length === 0 ? <p>No assignments</p> : (
        <ul>
          {assignments.map(a => <li key={a._id}>{a.title}</li>)}
        </ul>
      )}
    </div>
  );
}

export default AssignmentList;
