import React from 'react';

const ProfileAvatar = () => {
  return (
    <div className="relative">
      <img 
        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&q=80" 
        alt="Profile"
        className="w-20 h-20 rounded-full object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/150x150/EFEFEF/333333?text=M'; }}
      />
      <button className="absolute bottom-0 right-0 bg-[#6C25FF] p-1.5 rounded-full flex items-center justify-center">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-4 w-4 text-white" 
          viewBox="0 0 20 20" 
          fill="currentColor"
        >
          <path 
            fillRule="evenodd" 
            d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 8a3 3 0 100-6 3 3 0 000 6z" 
            clipRule="evenodd" 
          />
        </svg>
      </button>
    </div>
  );
};

export default ProfileAvatar;
