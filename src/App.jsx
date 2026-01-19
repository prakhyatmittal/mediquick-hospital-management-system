import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Register from './components/Register';
import Login from './components/Login';
import AppointmentBooking from './components/AppointmentBooking';
import Dashboard from './components/Dashboard';
import Prescription from './components/Prescription';
import Navbar from './components/Navbar';
import { useState } from 'react';
import Contact from './components/Contact';
import Support from './components/Support';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('loggedInUser'));

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <div className="pt-[120px] px-4">
        <Routes>
          <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />
          <Route path="/book-appointment" element={<AppointmentBooking />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/prescription" element={<Prescription />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
