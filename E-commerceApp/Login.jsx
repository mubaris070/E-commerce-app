// Login.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {
  const [text, setText] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const nav = useNavigate();

  // Redirect immediately on mount if already logged in
  useEffect(() => {
    const isLogged = localStorage.getItem("isLogged") === "true";
    const role = localStorage.getItem("role");
    if (isLogged) {
      if (role === "admin") nav("/admin/dashboard", { replace: true });
      else nav("/home", { replace: true });
    }
  }, [nav]);

  function handleChange(e) {
    setText({ ...text, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (!text.email) newErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(text.email)) newErrors.email = "Invalid email";
    if (!text.password || text.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  }

  async function submit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length !== 0) return;

    try {
      const res = await axios.get("http://localhost:5001/users");
      const user = res.data.find(
        (u) => u.email === text.email && u.password === text.password
      );

      if (!user) {
        setErrors({ general: "Invalid email or password" });
        return;
      }
        if (user.status === "Inactive") {
      setErrors({ general: "User is inactive" }); // <-- fixed
      toast.error("User Blocked")
      return;
    }

      // STORE STRINGS (important)
      localStorage.setItem("email", user.email);
      localStorage.setItem("isLogged", "true");
      localStorage.setItem("role", user.role || "user");

      // Redirect based on role and replace history
      if (user.role === "admin") {
        nav("/admin/dashboard", { replace: true });
      } else {
        nav("/home", { replace: true });
      }
    } catch (err) {
      console.error(err);
      setErrors({ general: "Something went wrong" });
    }
  }

  return (
    <div className="login-container">
      <h2 style={{ textAlign: "center" }}>Login</h2>
      <form onSubmit={submit}>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={text.email}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.email}</p>

        <label>Password:</label>
        <input
          type="password"
          name="password"
          placeholder="*******"
          value={text.password}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.password}</p>

        {errors.general && <p style={{ color: "red" }}>{errors.general}</p>}

        <button type="submit">Login</button>

        <p>
          Don't have an account? <Link to="/register">Sign up here</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
