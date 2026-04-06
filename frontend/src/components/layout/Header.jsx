import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import logo from '../../assets/logo.png';

const Header = ({ onLogout }) => {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    onLogout();
    setShowDropdown(false);
  };

  const handleEditProfile = () => {
    // Navigate to edit profile or open profile modal
    console.log('Edit profile clicked');
    setShowDropdown(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b-2 border-emerald-200">
      <div className="max-w-full px-6">
        <div className="flex items-center justify-between h-20 w-full">
          <div className="flex items-center gap-5">
              <img src={logo} alt="CEPMO Logo" className="h-14 w-14" />
            <div>
              <h1 className="text-xl font-bold text-slate-900 uppercase tracking-wide leading-tight">
                Urban Forestry Management Information System
              </h1>
              <p className="text-xs text-slate-600 font-semibold uppercase tracking-wider mt-1">
                City Government of Baguio • CEPMO • Urban Forestry Management Division
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <h4 className="text-slate-900 font-bold text-base uppercase tracking-wide">
                {user?.first_name?.toUpperCase()} {user?.last_name?.toUpperCase()}
              </h4>
              <span className="inline-block bg-emerald-700 text-white px-3 py-1 text-xs font-bold uppercase tracking-widest mt-1">
                {user?.role?.toUpperCase()}
              </span>
            </div>
            
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="text-slate-700 hover:text-emerald-700 transition-colors duration-200 p-2 hover:bg-slate-100 border-slate-200 hover:border-emerald-600"
              >
                <svg 
                  className="w-6 h-6" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M19 9l-7 7-7-7" 
                  />
                </svg>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white shadow-2xl border-2 border-slate-200 z-50">
                  <button
                    onClick={handleEditProfile}
                    className="w-full text-left px-5 py-3 text-slate-800 hover:bg-slate-100 transition-colors duration-200 flex items-center gap-3 font-semibold"
                  >
                    <svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                      />
                    </svg>
                    <span className="uppercase tracking-wide text-sm">Edit Profile</span>
                  </button>
                  <div className="border-t-2 border-slate-200"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-5 py-3 text-red-800 hover:bg-red-100 transition-colors duration-200 flex items-center gap-3 font-bold"
                  >
                    <svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" 
                      />
                    </svg>
                    <span className="uppercase tracking-wide text-sm">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
