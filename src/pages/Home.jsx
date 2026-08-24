  import React, { useEffect, useState } from 'react';
  import { useNavigate } from 'react-router-dom';

  function Home({ setIsLoggedIn }) {
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');

    useEffect(() => {
      const email = localStorage.getItem('loggedInUser');

      if (!email) {
        navigate('/');
      } else {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const matchedUser = users.find(user => user.email === email);
        if (matchedUser) {
          setUserName(matchedUser.name);
        }
      }
    }, [navigate]);

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-100 px-4">
        <div className="bg-white border border-blue-200 shadow-lg rounded-2xl p-10 max-w-xl w-full text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-4">
            Welcome, {userName}!
          </h2>
          <p className="text-lg text-gray-700">
            You have successfully logged in to the hospital appointment portal.
          </p>
          <p className="mt-3 text-sm text-gray-500">
            From here, you can book new appointments, view your medical prescriptions, or manage your dashboard.
          </p>
        </div>
      </div>
    );
  }

  export default Home;
