import React from "react";

const Support = () => {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "20px",
        paddingTop: "40px", // for spacing under fixed navbar
        color: "#1e3a8a",
        fontFamily: "Segoe UI, sans-serif"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px"
        }}
      >
        Customer Support
      </h2>

      <p style={{ textAlign: "center", marginBottom: "30px", fontSize: "16px" }}>
        We're here to help. If you're facing issues or have questions, check the FAQs below or contact us directly.
      </p>

      <div
        style={{
          backgroundColor: "#f9f9f9",
          padding: "25px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          marginBottom: "40px"
        }}
      >
        <h3 style={{ fontSize: "20px", marginBottom: "10px", fontWeight: "600" }}>Frequently Asked Questions</h3>
        <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
          <li><strong>How can I book an appointment?</strong> – Go to the "Book" tab and fill in your details.</li>
          <li><strong>How do I access my prescriptions?</strong> – Use the "Dashboard" tab after login.</li>
          <li><strong>Can I update my profile?</strong> – Yes, under the "Dashboard" page.</li>
          <li><strong>Forgot my login credentials?</strong> – Use the "Login" page and click on "Forgot Password".</li>
        </ul>
      </div>

      <div
        style={{
          backgroundColor: "#eef2ff",
          padding: "20px",
          borderRadius: "8px",
          textAlign: "center",
          fontSize: "15px"
        }}
      >
        <p>📞 24/7 Helpline: <strong>+91 12345 67890</strong></p>
        <p>📧 Email: <strong>help@mediquick.com</strong></p>
        <p>⏰ Support Hours: Mon - Sun, 8:00 AM to 10:00 PM</p>
      </div>
    </div>
  );
};

export default Support;
