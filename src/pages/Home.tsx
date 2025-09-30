import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import api from '../services/api';

interface DecodedToken {
  id: string;
  exp: number;
}

const Home: React.FC = () => {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
  const decoded = jwtDecode<DecodedToken>(token);
  if (decoded.exp * 1000 < Date.now()) {
    localStorage.removeItem('token');
    navigate('/login');
  } else {
    api.get('/auth/protected')
      .then((res) => setMessage(res.data.message))
      .catch(() => {
        localStorage.removeItem('token');
        navigate('/login');
      });
  }
} catch (err) {
  localStorage.removeItem('token');
  navigate('/login');
}

  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome to Home</h2>
        {message && <p className="text-green-500 mb-4">{message}</p>}
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
        >
          Logouts
        </button>
      </div>
    </div>
  );
};

export default Home;
