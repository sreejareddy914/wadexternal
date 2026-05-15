import React, { useState } from "react";
import "./pages.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <p>Access your student account securely</p>

      <form>
        <input name="email" placeholder="Enter Email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Enter Password" onChange={handleChange} />
        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;