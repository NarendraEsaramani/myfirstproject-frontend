import React, { useEffect, useState } from "react";

const API_URL = "https://myfirstproject-backend.onrender.com/api/courses";

function CourseList() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h2>Courses</h2>
      {courses.length === 0 ? <p>No courses available</p> : (
        <ul>
          {courses.map(course => <li key={course._id}>{course.name}</li>)}
        </ul>
      )}
    </div>
  );
}

export default CourseList;
