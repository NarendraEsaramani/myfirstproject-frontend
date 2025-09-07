import React, { useEffect, useState } from "react";

const INSTRUCTOR_URL = "https://myfirstproject-backend.onrender.com/api/instructor";

function InstructorDashboard() {
  const [info, setInfo] = useState({});

  useEffect(() => {
    fetch(INSTRUCTOR_URL)
      .then(res => res.json())
      .then(data => setInfo(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h2>Instructor Dashboard</h2>
      <p>Name: {info.name || "N/A"}</p>
      <p>Email: {info.email || "N/A"}</p>
    </div>
  );
}

export default InstructorDashboard;
