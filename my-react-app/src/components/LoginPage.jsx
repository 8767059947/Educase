import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      console.log('Form Submitted:', { email, password });
      navigate('/profile');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center font-sans">
      <div className="w-full h-screen bg-white p-6 flex flex-col justify-start pt-16 sm:max-w-sm sm:h-auto sm:min-h-[80vh] sm:rounded-2xl sm:shadow-xl">
        <div className="flex-grow">
          <h1 className="text-3xl font-bold text-black mb-3">
            Signin to your PopX account
          </h1>
          <p className="text-lg text-gray-500 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div className="relative">
              <input 
                type="email" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-md border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-purple-600 peer"
                placeholder=" " 
              />
              <label 
                htmlFor="email" 
                className="absolute text-sm text-purple-600 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
              >
                Email Address
              </label>
            </div>
            
            {/* Password Input */}
            <div className="relative">
              <input 
                type="password" 
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-md border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-purple-600 peer"
                placeholder=" " 
              />
              <label 
                htmlFor="password" 
                className="absolute text-sm text-purple-600 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
              >
                Password
              </label>
            </div>
          </form>
        </div>
        
        <div className="w-full">
          <button 
            type="submit"
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`w-full text-white py-3 rounded-md text-lg transition-colors duration-300 ${
              isFormValid ? 'bg-[#6C25FF] cursor-pointer' : 'bg-[#9B9B9B] cursor-not-allowed'
            }`}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
