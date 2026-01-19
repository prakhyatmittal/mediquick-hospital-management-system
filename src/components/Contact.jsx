import React from "react";

const Contact = () => {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "20px",
        paddingTop: "40px", // extra top padding for navbar
        color: "#1e3a8a",
        fontFamily: "Segoe UI, sans-serif"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px", fontSize: "28px", fontWeight: "bold" }}>
        Contact Us
      </h2>

      <p style={{ textAlign: "center", marginBottom: "30px", fontSize: "16px" }}>
        Have questions or concerns? Reach out to us and we’ll get back to you as soon as possible.
      </p>

      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          backgroundColor: "#f9f9f9",
          padding: "25px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
        }}
      >
        <label>
          Name:
          <input
            type="text"
            placeholder="Your full name"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            placeholder="you@example.com"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          />
        </label>

        <label>
          Message:
          <textarea
            rows="5"
            placeholder="Write your message here..."
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              resize: "vertical"
            }}
          ></textarea>
        </label>

        <button
          type="submit"
          style={{
            backgroundColor: "#1e3a8a",
            color: "white",
            border: "none",
            padding: "12px",
            fontWeight: "bold",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Send Message
        </button>
      </form>

      <div style={{ marginTop: "40px", textAlign: "center", fontSize: "14px" }}>
        <p>📍 MediQuick Hospital, Delhi, India</p>
        <p>📞 +91 12345 67890</p>
        <p>📧 support@mediquick.com</p>
      </div>
    </div>
  );
};

export default Contact;
