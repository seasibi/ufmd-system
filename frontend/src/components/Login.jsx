import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import cepmo from '../assets/cepmo-logo.png';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password);

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="tree-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50 10 L60 30 L55 30 L65 50 L60 50 L70 70 L30 70 L40 50 L35 50 L45 30 L40 30 Z" fill="#065f46" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tree-pattern)" />
        </svg>
      </div>

      {/* Login Card Container */}
      <div className="relative w-full max-w-md mx-4">
        {/* Official Government Card */}
        <div className="bg-white shadow-2xl border-t-8 border-emerald-800">
          {/* Logo Placeholder */}
          <div className="px-10 pt-10 pb-6 bg-slate-50 border-b-2 border-slate-200">
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 bg-white border-4 border-emerald-800 shadow-lg flex items-center justify-center">
                <img 
                  src={cepmo} 
                  alt="CEPMO Logo" 
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight mb-2">
                Urban Forestry Management Information System
              </h1>
              <p className="text-sm font-bold text-slate-600 uppercase tracking-widest">
                Urban Forestry Management Division
              </p>
              <div className="mt-4 pt-4 border-t border-slate-300">
                <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                  City Environment & Parks Management Office
                </p>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <div className="px-10 py-8">
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider mb-6 text-center">
              Official Personnel Access
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-300 bg-white text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-900/20 focus:border-emerald-800 transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-300 bg-white text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-900/20 focus:border-emerald-800 transition-all"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-3 px-4 py-3 bg-red-100 border-l-4 border-red-800">
                  <svg className="w-5 h-5 text-red-800 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-red-900 font-bold uppercase tracking-wide">{error}</p>
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-800 hover:bg-emerald-900 disabled:bg-slate-400 text-white py-4 px-6 font-bold uppercase tracking-wider transition-all duration-200 shadow-lg border-2 border-emerald-700 disabled:border-slate-300 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg 
                      className="animate-spin h-5 w-5 mr-3" 
                      style={{ animationDuration: '2s' }}
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24"
                    >
                      <circle 
                        className="opacity-20" 
                        cx="12" 
                        cy="12" 
                        r="10" 
                        stroke="currentColor" 
                        strokeWidth="3"
                      />
                      <path 
                        fill="currentColor" 
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Authenticating...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Access System
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Footer Info */}
          <div className="px-10 py-4 bg-slate-800 text-center border-t-4 border-slate-700">
            <p className="text-xs text-slate-300 font-semibold uppercase tracking-widest">
              Official Government Portal
            </p>
            <p className="text-xs text-slate-400 mt-1">
              City of Baguio • Urban Forest Management Division
            </p>
          </div>
        </div>

        {/* Official Seal Watermark */}
        <div className="text-center mt-6">
          <p className="text-xs text-slate-600 font-bold uppercase tracking-wider">
            Authorized Personnel Only
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
