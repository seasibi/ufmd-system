import React from 'react';

const Loader = ({ 
  size = 'md', 
  fullScreen = false,
  message = 'Loading...',
  variant = 'spinner'
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  const loaderContent = (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="relative">
        {/* Outer ring - Forest green */}
        <svg 
          className={`${sizeClasses[size]} animate-spin`}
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
            stroke="#065f46" 
            strokeWidth="3"
          />
          <path 
            fill="#065f46" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        
        {/* Environmental icon center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className={`${sizeClasses[size]} text-emerald-800`} style={{ width: '60%', height: '60%' }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
          </svg>
        </div>
      </div>
      
      {message && (
        <div className="flex flex-col items-center gap-3">
          <p className="text-slate-800 font-bold text-lg uppercase tracking-wider">{message}</p>
          <div className="flex gap-2">
            <span className="w-3 h-3 bg-emerald-800 rounded-sm animate-pulse" style={{ animationDelay: '0ms', animationDuration: '1.5s' }}></span>
            <span className="w-3 h-3 bg-emerald-700 rounded-sm animate-pulse" style={{ animationDelay: '200ms', animationDuration: '1.5s' }}></span>
            <span className="w-3 h-3 bg-emerald-600 rounded-sm animate-pulse" style={{ animationDelay: '400ms', animationDuration: '1.5s' }}></span>
          </div>
        </div>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-100">
        <div className="bg-white p-12 shadow-2xl border-t-4 border-emerald-800">
          {loaderContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-12">
      {loaderContent}
    </div>
  );
};

export default Loader;
