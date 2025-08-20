import React from 'react';

const Container = ({ children, className }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center font-sans">
      <div 
        className={`w-full h-screen bg-white flex flex-col 
                   sm:max-w-sm sm:h-auto sm:min-h-[90vh] sm:rounded-2xl sm:shadow-xl 
                   ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

export default Container;