import React from 'react';

const SelectInput = ({ 
  label, 
  name,
  value, 
  onChange, 
  options = [],
  placeholder = 'Select an option...',
  required = false,
  error = '',
  helpText = '',
  disabled = false,
  className = ''
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-bold text-slate-800 uppercase tracking-wider">
          {label}
          {required && <span className="text-red-700 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`
            w-full px-4 py-3.5 
            border border-slate-300 bg-white text-slate-900 font-medium
            focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-700
            disabled:bg-slate-100 disabled:cursor-not-allowed
            transition-all
            appearance-none
            ${error ? 'border-red-600 bg-red-50' : ''}
          `}
        >
          <option value="">{placeholder}</option>
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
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

export default SelectInput;
