import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white shadow-md border-t border-gray-200 py-4">
      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 w-full">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Registry of Operations & Tree Stewardship (ROOTS) Information System
            </span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-500">
            <span>City Government of Baguio</span>
            <span className="text-gray-300">•</span>
            <span>City Environment and Natural Resources Office</span>
            <span className="text-gray-300">•</span>
            <span>Urban Forestry Management Division</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
