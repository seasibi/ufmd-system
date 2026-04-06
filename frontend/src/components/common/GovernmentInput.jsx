import React, { useState } from 'react';

const GovernmentInput = ({ 
  label, 
  value, 
  onChange, 
  placeholder = '',
  required = false,
  prefix = '',
  suffix = '',
  maxLength,
  pattern,
  helpText = '',
  error = '',
  icon = null
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e) => {
    let newValue = e.target.value.toUpperCase();
    
    if (pattern) {
      const regex = new RegExp(pattern);
      if (!regex.test(newValue) && newValue !== '') {
        return;
      }
    }
    
    if (maxLength && newValue.length > maxLength) {
      return;
    }
    
    onChange(newValue);
  };

  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm font-bold text-slate-800 uppercase tracking-wider">
        {icon && <span className="text-emerald-800">{icon}</span>}
        {label}
        {required && <span className="text-red-700 ml-1">*</span>}
      </label>
      
      <div className="relative">
        {prefix && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none bg-slate-100 border-r-2 border-slate-300">
            <span className="text-slate-700 font-mono font-bold text-sm px-2">{prefix}</span>
          </div>
        )}
        
        {suffix && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <span className="text-slate-500 font-mono font-semibold text-xs">{suffix}</span>
          </div>
        )}
        
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          required={required}
          className={`
            w-full px-5 py-4 
            ${prefix ? 'pl-28' : ''}
            ${suffix ? 'pr-20' : ''}
            font-mono text-base font-bold tracking-widest
            bg-white border-2 
            transition-all duration-150
            ${error 
              ? 'border-red-600 focus:border-red-700 bg-red-50' 
              : isFocused 
                ? 'border-emerald-700 bg-white' 
                : 'border-slate-300 hover:border-slate-400 bg-white'
            }
            focus:outline-none focus:ring-2 focus:ring-emerald-600
            placeholder:text-slate-400 placeholder:font-normal placeholder:tracking-normal
          `}
          style={{
            letterSpacing: '0.15em',
            textTransform: 'uppercase'
          }}
        />
        
        {value && !error && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <svg className="w-6 h-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        )}
      </div>
      
      {helpText && !error && (
        <div className="flex items-start gap-2 px-3 py-2 bg-slate-100 border-l-4 border-slate-400">
          <svg className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-slate-700 font-medium">{helpText}</p>
        </div>
      )}
      
      {error && (
        <div className="flex items-start gap-2 px-3 py-2 bg-red-100 border-l-4 border-red-700">
          <svg className="w-5 h-5 text-red-700 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <p className="text-sm text-red-800 font-bold uppercase tracking-wide">{error}</p>
        </div>
      )}
    </div>
  );
};

export default GovernmentInput;
