import React, { useState } from 'react';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password } = formData;

    if (!name || !email || !password) {
      setMessage("All fields are required.");
      return;
    }

    let userList = JSON.parse(localStorage.getItem('users')) || [];

    let existingUser = userList.find(user => user.email === email);
    if (existingUser) {
      alert("User is already registered with this email.");
      return;
    }

    userList.push(formData);
    localStorage.setItem('users', JSON.stringify(userList));
    setMessage("Registration Successful!");

    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #eff6ff, #dbeafe)",
        paddingTop: "130px",
        paddingBottom: "40px",
        fontFamily: "Segoe UI, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#f9f9f9",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "26px",
            fontWeight: "bold",
            color: "#1e3a8a",
            marginBottom: "25px"
          }}
        >
          Patient Registration
        </h2>

        {message && (
          <div
            style={{
              marginBottom: "16px",
              padding: "10px",
              borderRadius: "6px",
              backgroundColor: "#d1fae5",
              color: "#065f46",
              border: "1px solid #a7f3d0",
              textAlign: "center",
              fontWeight: "500"
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#1e3a8a", fontWeight: "500" }}>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #93c5fd",
                borderRadius: "8px",
                backgroundColor: "#eef2ff",
                color: "#1e3a8a"
              }}
            />
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#1e3a8a", fontWeight: "500" }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #93c5fd",
                borderRadius: "8px",
                backgroundColor: "#eef2ff",
                color: "#1e3a8a"
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#1e3a8a", fontWeight: "500" }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #93c5fd",
                borderRadius: "8px",
                backgroundColor: "#eef2ff",
                color: "#1e3a8a"
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#1e3a8a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              transition: "background-color 0.3s"
            }}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
