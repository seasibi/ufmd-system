import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';

const Sidebar = ({ className = "", onNavigate }) => {
  const { user } = useAuth();

  const handleNavigation = (path) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const adminMenuItems = [
    { 
      title: 'Dashboard', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ), 
      action: 'Main Dashboard',
      path: '/dashboard'
    },
    { 
      title: 'User Management', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292A1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ), 
      action: 'Manage Users',
      path: '/users'
    },
  ];

  const forestryMenuItems = [
    { 
      title: 'Dashboard', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ), 
      action: 'Main Dashboard',
      path: '/dashboard'
    },
    { 
      title: 'Field Data', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6 4h.01M9 16h.01" />
        </svg>
      ), 
      action: 'View Data',
      path: '/field-data'
    },
    { 
      title: 'Reports', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ), 
      action: 'Generate Report',
      path: '/reports'
    },
    { 
      title: 'Maps', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ), 
      action: 'View Maps',
      path: '/maps'
    },
    { 
      title: 'Tasks', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ), 
      action: 'My Tasks',
      path: '/tasks'
    },
  ];

  const permitMenuItems = [
    { 
      title: 'Tree Cutting', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4v10m0-4a2 2 0 110 4m-6 0a2 2 0 100 4m0-4v10a2 2 0 110 4m-6 0v6m0 0v-10m0 0h6m-6 0h6" />
        </svg>
      ), 
      action: 'ETCP Permits',
      path: '/permits/ETCP'
    },
    { 
      title: 'Tree Pruning', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l19 19m-7-7L19 19m-7-7L19 19m-7-7L19 19m-7-7L19 19m-7-7L19 19" />
        </svg>
      ), 
      action: 'TP Permits',
      path: '/permits/TP'
    },
    { 
      title: 'Tree Retrieval', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10M7 7l-3 3m0 0l3-3m-3 3h10M7 17h10M7 17l-3 3m0 0l3-3m-3 3h10" />
        </svg>
      ), 
      action: 'RP Permits',
      path: '/permits/RP'
    },
  ];

  // Combine menu items with permits for both roles
  const allMenuItems = user?.role === 'admin' 
    ? [...adminMenuItems, { title: 'Permits', icon: null, action: 'Permit Management', path: null, isCollapsible: true, items: permitMenuItems }]
    : [...forestryMenuItems, { title: 'Permits', icon: null, action: 'Permit Management', path: null, isCollapsible: true, items: permitMenuItems }];

  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleMenu = (menuTitle) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuTitle]: !prev[menuTitle]
    }));
  };

  const renderMenuItem = (item, index) => {
    if (item.isCollapsible) {
      const isExpanded = expandedMenus[item.title];
      
      return (
        <div key={index} className="mb-2">
          <button
            onClick={() => toggleMenu(item.title)}
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between text-gray-700 hover:text-gray-900"
          >
            <div className="flex items-center space-x-3">
              {item.icon && item.icon}
              <span>{item.title}</span>
            </div>
            <svg 
              className={`w-4 h-4 transform transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {isExpanded && (
            <div className="ml-4 mt-1 space-y-1">
              {item.items.map((subItem, subIndex) => (
                <button
                  key={subIndex}
                  onClick={() => handleNavigation(subItem.path)}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-3 text-gray-600 hover:text-gray-900"
                >
                  {subItem.icon}
                  <span>{subItem.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      );
    }
    
    return (
      <button
        key={index}
        onClick={() => handleNavigation(item.path)}
        className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-3 text-gray-700 hover:text-gray-900"
      >
        {item.icon}
        <span>{item.title}</span>
      </button>
    );
  };

  return (
    <aside className={`w-64 bg-white shadow-lg h-screen ${className}`}>
      <div className="p-6">
        <nav className="space-y-2">
          {allMenuItems.map((item, index) => renderMenuItem(item, index))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
