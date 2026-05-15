import React from "react";
import "./pages.css";

function Home() {
  return (
    <>
      
<div className="hero">
  <div className="hero-content">
    <h1>Student Management System</h1>
    <p>Manage student data efficiently and easily</p>
  </div>
</div>
      <div className="container">
        <h2>Welcome</h2>
        <p>
          This system helps institutions manage student records, track
          performance, and maintain organized data. It provides an easy-to-use
          interface for students and administrators.
        </p>

        <p>
          With features like registration, login, and information access,
          this application simplifies student data handling and improves
          productivity.
        </p>
      </div>
    </>
  );
}

export default Home;