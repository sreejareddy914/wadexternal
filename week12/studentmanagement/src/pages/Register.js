import React, { useState } from "react";
import "./pages.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h2>Create Account</h2>
      <p>Register to manage your student profile</p>

      <form>
        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email Address" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        <button>Register</button>
      </form>
    </div>
  );
}

export default Register;