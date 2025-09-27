import React from "react";


function StudentCard({ name, age, course }) {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
        width: "220px",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          backgroundColor: "#8b5cf6",
          color: "white",
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "24px",
          margin: "0 auto 12px auto",
        }}
      >
        👤
      </div>

      {/* Name */}
      <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "8px" }}>
        {name}
      </h3>

      {/* Age */}
      <p style={{ margin: "6px 0", color: "#555" }}>📅 {age} years old</p>

      {/* Course */}
      <p
        style={{
          margin: "6px 0",
          backgroundColor: "#ede9fe",
          color: "#6d28d9",
          display: "inline-block",
          padding: "4px 10px",
          borderRadius: "6px",
          fontWeight: "500",
        }}
      >
        {course}
      </p>
    </div>
  );
}

// Main App
function App() {
  const students = [
    { name: "Joms", age: 21, course: "BSIT" },
    { name: "MJ", age: 22, course: "BSIT" },
    { name: "Drax", age: 23, course: "BSIT" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "8px" }}>
        Student Card
      </h1>
      <p style={{ marginBottom: "30px", color: "#555" }}>
        Meet our talented students
      </p>

      {/* Grid of student cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {students.map((student, index) => (
          <StudentCard
            key={index}
            name={student.name}
            age={student.age}
            course={student.course}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
