import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateAccountPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const isFormValid = 
    formData.fullName.trim() !== '' &&
    formData.phone.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.password.trim() !== '' &&
    formData.isAgency !== null;
    
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      console.log('Form Submitted:', formData);
      navigate('/profile'); 
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center font-sans">
      <div className="w-full h-screen bg-white p-6 flex flex-col justify-start pt-10 sm:max-w-sm sm:h-auto sm:min-h-[95vh] sm:rounded-2xl sm:shadow-xl">
        <div className="flex-grow">
          <h1 className="text-3xl font-bold text-black mb-6">
            Create your PopX account
          </h1>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Input Fields */}
            <div className="relative">
              <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-md border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-purple-600 peer" placeholder=" " />
              <label htmlFor="fullName" className="absolute text-sm text-purple-600 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Full Name<span className="text-red-500">*</span></label>
            </div>
            <div className="relative">
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-md border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-purple-600 peer" placeholder=" " />
              <label htmlFor="phone" className="absolute text-sm text-purple-600 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Phone number<span className="text-red-500">*</span></label>
            </div>
            <div className="relative">
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-md border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-purple-600 peer" placeholder=" " />
              <label htmlFor="email" className="absolute text-sm text-purple-600 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Email address<span className="text-red-500">*</span></label>
            </div>
            <div className="relative">
              <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} className="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-md border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-purple-600 peer" placeholder=" " />
              <label htmlFor="password" className="absolute text-sm text-purple-600 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Password<span className="text-red-500">*</span></label>
            </div>
            <div className="relative">
              <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-md border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-purple-600 peer" placeholder=" " />
              <label htmlFor="company" className="absolute text-sm text-purple-600 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Company name</label>
            </div>

            {/* Radio Buttons */}
            <div>
              <p className="text-sm text-gray-700 mb-2">Are you an Agency?<span className="text-red-500">*</span></p>
              <div className="flex items-center space-x-4">
                <label htmlFor="agencyYes" className="flex items-center cursor-pointer">
                  <input type="radio" id="agencyYes" name="isAgency" value="Yes" checked={formData.isAgency === 'Yes'} onChange={handleChange} className="h-5 w-5 text-purple-600 border-gray-400 focus:ring-purple-500"/>
                  <span className="ml-2 text-sm text-gray-900">Yes</span>
                </label>
                <label htmlFor="agencyNo" className="flex items-center cursor-pointer">
                  <input type="radio" id="agencyNo" name="isAgency" value="No" checked={formData.isAgency === 'No'} onChange={handleChange} className="h-5 w-5 text-purple-600 border-gray-400 focus:ring-purple-500"/>
                  <span className="ml-2 text-sm text-gray-900">No</span>
                </label>
              </div>
            </div>
          </form>
        </div>
        
        <div className="w-full mt-6">
          <button 
            type="button"
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`w-full text-white py-3 rounded-md text-lg transition-colors duration-300 ${isFormValid ? 'bg-[#6C25FF]' : 'bg-[#9B9B9B] cursor-not-allowed'}`}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateAccountPage;
