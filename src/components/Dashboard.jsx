import { useEffect, useState } from "react";

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = () => {
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const userAppointments = allAppointments.filter(
      appointment => appointment.email === user.email
    );
    setAppointments(userAppointments);
  };

  const handleRemove = (indexToRemove) => {
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];

    const updatedAllAppointments = allAppointments.filter(app => {
      if (app.email !== user.email) return true;

      const target = appointments[indexToRemove];
      return !(
        app.doctorName === target.doctorName &&
        app.date === target.date &&
        app.time === target.time
      );
    });

    localStorage.setItem('appointments', JSON.stringify(updatedAllAppointments));
    fetchAppointments();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #eff6ff, #dbeafe)",
        padding: "80px 20px 40px", // extra top padding for navbar
        fontFamily: "Segoe UI, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          backgroundColor: "#f9f9f9",
          padding: "25px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          marginBottom: "40px"
        }}
      >
        <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#1e3a8a", textAlign: "center", marginBottom: "20px" }}>
          Your Appointments
        </h2>

        {appointments.length === 0 ? (
          <p style={{ textAlign: "center", color: "#555" }}>No appointments found.</p>
        ) : (
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {appointments.map((appointment, index) => (
              <li
                key={index}
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid #c7d2fe",
                  borderRadius: "8px",
                  padding: "16px",
                  marginBottom: "16px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
                }}
              >
                <p><strong style={{ color: "#1e3a8a" }}>Doctor:</strong> {appointment.doctorName}</p>
                <p><strong style={{ color: "#1e3a8a" }}>Date:</strong> {appointment.date}</p>
                <p><strong style={{ color: "#1e3a8a" }}>Time:</strong> {appointment.time}</p>
                <button
                  onClick={() => handleRemove(index)}
                  style={{
                    marginTop: "12px",
                    backgroundColor: "#d9534f",
                    color: "white",
                    padding: "8px 16px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "500"
                  }}
                >
                  Cancel Appointment
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
