import React, { useState } from "react";
import Student from "./components/Student";
import Instructor from "./components/Instructor";
import Admin from "./components/Admin";

function App() {
  const [role, setRole] = useState("student");

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>E-Learning Dashboard</h1>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="student">Student</option>
        <option value="instructor">Instructor</option>
        <option value="admin">Admin</option>
      </select>

      <hr />

      {role === "student" && <Student />}
      {role === "instructor" && <Instructor />}
      {role === "admin" && <Admin />}
    </div>
  );
}

export default App;