

import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul Sharma", course: "React JS" },
    { id: 2, name: "Amit Kumar", course: "AWS Cloud" },
    { id: 3, name: "Priya Singh", course: "DevOps" }
  ]);

  const addStudent = () => {
    const newStudent = {
      id: Date.now(),
      name: "New Student",
      course: "Linux"
    };

    setStudents([...students, newStudent]);
  };

  return (
    <div className="container">
      <nav>
        <h2>Student Dashboard</h2>
        <span>Welcome Admin</span>
      </nav>

      <h1>Dashboard</h1>
      <p>Manage your students here.</p>

      <div className="cards">
        <div className="card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="card">
          <h3>Available Courses</h3>
          <h2>4</h2>
        </div>
      </div>

      <div className="student-section">
        <h2>Student List</h2>

        <button onClick={addStudent}>
          + Add Student
        </button>

        {students.map((student) => (
          <div className="student" key={student.id}>
            <span>{student.name}</span>
            <span>{student.course}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
