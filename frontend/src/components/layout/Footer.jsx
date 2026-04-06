import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white shadow-md py-6 mt-auto" style={{ borderTop: '1px solid #e2e8f0' }}>
      <div className="max-w-full px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-slate-700 text-sm font-semibold uppercase tracking-wider">
              © {new Date().getFullYear()} Urban Forestry Management Information System
            </span>
            <span className="text-slate-500 text-xs mt-1">
              All Rights Reserved
            </span>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center gap-3 text-xs text-slate-700 font-semibold uppercase tracking-wider">
              <span>City Government of Baguio</span>
              <span className="text-emerald-700">•</span>
              <span>CEPMO </span>
              <span className="text-emerald-700">•</span>
              <span>Urban Forestry Management Division</span>
            </div>
            <span className="text-slate-500 text-xs mt-1">
              Professional Environmental Services
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
