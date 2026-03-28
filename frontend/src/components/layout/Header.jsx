import React from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import logo from '../../assets/logo.png';

const Header = ({ onLogout }) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onLogout();
  };

  const getRoleColor = (role) => {
    return role === 'admin' ? 'bg-red-500' : 'bg-primary-600';
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 p-2">
      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 w-full">
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo" className="h-15 w-15" /> 
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Registry of Operations & Tree Stewardship (ROOTS) Information System</h1>
              <text>City Government of Baguio - City Environment and Natural Resources Office - Urban Forestry Management Division</text>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium">
              {user?.first_name} {user?.last_name}
            </span>
            <span 
              className={`text-white px-3 py-1 rounded-full text-xs font-semibold ${getRoleColor(user?.role)}`}
            >
              {user?.role?.toUpperCase()}
            </span>
            <button 
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
