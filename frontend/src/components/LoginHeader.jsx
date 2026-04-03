import React from 'react';
import logo from '../assets/logo.png';

const LoginHeader = () => {
  return (
    <header className="bg-green-900 shadow-md sticky top-0 z-50 p-2">
      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 w-full">
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo" className="h-15 w-15" /> 
            <div>
              <h1 className="text-2xl font-bold text-white">Registry of Operations & Tree Stewardship (ROOTS) Information System</h1>
              <p className="text-white">City Government of Baguio - City Environment and Natural Resources Office - Urban Forestry Management Division</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;
