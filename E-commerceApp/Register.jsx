import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './register.css';
import axios from 'axios';

function Register() {
  const [text, setText] = useState({
    username: '',
    email: '',
    password: '',
    confirmpassword: '',
    // role: 'user' // default role
  });
  const [errors, setErrors] = useState({});

  const nav = useNavigate();

  function handle(e) {
    setText({ ...text, [e.target.name]: e.target.value });
  }

  const validate = () => {
    const newerrors = {};
    if (!text.username || text.username.length < 5) {
      newerrors.username = "Username must be at least 5 characters";
    }
    if (!text.email) {
      newerrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(text.email)) {
      newerrors.email = "Email is invalid";
    }
    if (!text.password || text.password.length < 6) {
      newerrors.password = "Password must be at least 6 characters";
    }
    if (!text.confirmpassword || text.password !== text.confirmpassword) {
      newerrors.confirmpassword = "Passwords do not match";
    }
    return newerrors;
  };

  function submit(e) {
    e.preventDefault();
    const validaterr = validate();
    setErrors(validaterr);

    if (Object.keys(validaterr).length === 0) {
      axios.post("http://localhost:5001/users", {
        id: Date.now(), // simple unique ID
        username: text.username,
        email: text.email,
        password: text.password,
        cart: [],
        wishlist: [],
        orders: [],
        role: "user"// save role
      })
      .then(() => {
        alert("Registration Successful!");
        setText({
          username: '',
          email: '',
          password: '',
          confirmpassword: '',
        });
        setErrors({});
        localStorage.setItem('isLogged', true);
        localStorage.setItem('email', text.email);
        localStorage.setItem('role', "user"); // save role
        nav('/home');
      })
      .catch(error => console.error("Error occurred", error));
    }
  }

  return (
    <div className="form-container">
      <h2 style={{textAlign:"center"}}>Register</h2>
      <form onSubmit={submit}>
        <label>Username:</label>
        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={text.username}
          onChange={handle}
        />
        <p className="error">{errors.username}</p>

        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={text.email}
          onChange={handle}
        />
        <p className="error">{errors.email}</p>

        <label>Password:</label>
        <input
          type="password"
          name="password"
          placeholder="******"
          value={text.password}
          onChange={handle}
        />
        <p className="error">{errors.password}</p>

        <label>Confirm Password:</label>
        <input
          type="password"
          name="confirmpassword"
          placeholder="******"
          value={text.confirmpassword}
          onChange={handle}
        />
        <p className="error">{errors.confirmpassword}</p>

        {/* Optional: let admin select role */}
        {/* <select name="role" value={text.role} onChange={handle}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select> */}

        <button type="submit">Register</button>
      </form>
      <p style={{textAlign:"center"}}>
        Already have an account? <Link to="/login">Sign in here</Link>
      </p>
    </div>
  );
}

export default Register;
