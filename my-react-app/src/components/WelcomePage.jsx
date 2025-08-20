// src/pages/WelcomePage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
    const navigate = useNavigate();
  return (
    // Yeh hamara naya wrapper hai
    // Yeh screen ko halka gray background dega aur content ko center mein layega
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      
      {/* Yeh hamara main "phone-sized" container hai */}
      <div 
        className="w-full h-screen bg-white p-6 flex flex-col justify-end
                   sm:max-w-sm sm:h-auto sm:min-h-[80vh] sm:rounded-2xl sm:shadow-xl"
      >
        <div className="mb-8">
          {/* Heading */}
          <h1 className="text-3xl font-bold text-black mb-2">
            Welcome to PopX
          </h1>
          
          {/* Sub-heading */}
          <p className="text-lg text-gray-500 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
          
          {/* Create Account Button */}
          <button onClick={() => navigate('/signup')} className="w-full bg-[#6C25FF] text-white py-3 rounded-md text-lg mb-3 hover:bg-purple-700">
            Create Account
          </button>
          
          {/* Login Button */}
          <button onClick={() => navigate('/login')} className="w-full bg-[#CEBAFB] text-black font-semibold py-3 rounded-md text-lg hover:bg-purple-300">
            Already Registered? Login
          </button>
        </div>
      </div>

    </div>
  );
};

export default WelcomePage;