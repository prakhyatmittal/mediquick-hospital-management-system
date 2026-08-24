import { Link, useNavigate } from "react-router-dom";

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const topBarStyle = {
    backgroundColor: "#ffffff",
    padding: "12px 0",
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    color: "#1e3a8a",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1050
  };

  const navStyle = {
    backgroundColor: "#ffffff",
    padding: "8px 8px",
    position: "fixed",
    top: "35px", // ✅ shifted down to make space for top bar
    left: 0,
    width: "100%",
    zIndex: 1000,
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
  };

  const wrapperStyle = {
    maxWidth: "1450px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: "50px"
  };

  const leftLinksStyle = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "16px"
  };

  const rightButtonsStyle = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "16px"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#1e3a8a",
    fontWeight: "500",
    whiteSpace: "nowrap",
    paddingTop:"5px",
    paddingBotton:"5px"
  };

  const buttonStyle = {
    cursor: "pointer",
    padding: "6px 14px",
    backgroundColor: "#d9534f",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontWeight: "500",
    whiteSpace: "nowrap"
  };

  return (
    <>
      {/* 🔵 Top Hospital Name Bar */}
      <div style={topBarStyle}>
        🏥 MediQuick Hospital
      </div>

      {/* 🔷 Main Navigation Bar */}
      <nav style={navStyle}>
        <div style={wrapperStyle}>
          {/* Left Navigation Links */}
          <div style={leftLinksStyle}>
            <Link to="/home" style={linkStyle}>Home</Link>
            <Link to="/about" style={linkStyle}>About</Link>
            {isLoggedIn && (
              <>
                <Link to="/book-appointment" style={linkStyle}>Book</Link>
                <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
                <Link to="/prescription" style={linkStyle}>Prescription</Link>
              </>
            )}
            <Link to="/contact" style={linkStyle}>Contact</Link>
            <Link to="/support" style={linkStyle}>Support</Link>
          </div>

          {/* Right Auth Buttons */}
          <div style={rightButtonsStyle}>
            {isLoggedIn ? (
              <button onClick={handleLogout} style={buttonStyle}>Logout</button>
            ) : (
              <>
                <Link to="/register" style={linkStyle}>Register</Link>
                <Link to="/login" style={linkStyle}>Login</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Spacer below fixed navbar + top bar */}
      <div style={{ height: "130px" }}></div>
    </>
  );
}

export default Navbar;
