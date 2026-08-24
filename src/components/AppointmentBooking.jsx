import React, { useState } from 'react';

const doctors = ['Dr. A', 'Dr. B', 'Dr. C'];

export default function AppointmentBooking() {
  const [doctorData, setDoctorData] = useState({ doctorName: '', date: '', time: '' });

  const handleChange = (e) => {
    setDoctorData({ ...doctorData, [e.target.name]: e.target.value });
  };

  const user = JSON.parse(localStorage.getItem('user'));

  const handleSubmit = (e) => {
    e.preventDefault();
    const appointmentList = JSON.parse(localStorage.getItem('appointments')) || [];
    const appointmentWithUser = { ...doctorData, email: user.email };
    appointmentList.push(appointmentWithUser);
    localStorage.setItem('appointments', JSON.stringify(appointmentList));
    alert(`Appointment booked with ${doctorData.doctorName}`);
    setDoctorData({ doctorName: '', date: '', time: '' });
  };

  // 👇 Get tomorrow's date in yyyy-mm-dd format
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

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
          Book an Appointment
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#1e3a8a", fontWeight: "500" }}>
              Select Doctor
            </label>
            <select
              name="doctorName"
              value={doctorData.doctorName}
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
            >
              <option value="">-- Choose Doctor --</option>
              {doctors.map((doc) => (
                <option key={doc} value={doc}>
                  {doc}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#1e3a8a", fontWeight: "500" }}>
              Select Date
            </label>
            <input
              type="date"
              name="date"
              value={doctorData.date}
              onChange={handleChange}
              required
              min={minDate} // ✅ Restrict date to tomorrow onwards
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
              Select Time
            </label>
            <input
              type="time"
              name="time"
              value={doctorData.time}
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
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
