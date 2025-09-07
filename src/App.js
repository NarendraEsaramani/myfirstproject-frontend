import React from "react";
import CourseList from "./components/CourseList";
import AssignmentList from "./components/AssignmentList";
import Chat from "./components/Chat";
import Dashboard from "./components/Dashboard";
import InstructorDashboard from "./components/InstructorDashboard";
import Feedback from "./components/Feedback";
import "./index.css";

function App() {
  return (
    <div className="app">
      <h1 className="app-header">Hybrid Learning Platform</h1>

      {/* First row: Courses and Assignments */}
      <div className="section">
        <CourseList />
        <AssignmentList />
      </div>

      {/* Second row: Dashboard and Instructor Dashboard */}
      <div className="section">
        <Dashboard />
        <InstructorDashboard />
      </div>

      {/* Third row: Chat and Feedback */}
      <div className="section">
        <Chat />
        <Feedback />
      </div>
    </div>
  );
}

export default App;
