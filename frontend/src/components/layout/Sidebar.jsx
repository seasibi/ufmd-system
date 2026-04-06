import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import UserManagement from '../../assets/user_management.svg';
import Permit from '../../assets/permit.svg';
import Folders from '../../assets/folders.svg';
import Dashboard from '../../assets/dashboard.svg';

const Sidebar = ({ className = "", onNavigate, currentPath = "" }) => {
  const { user } = useAuth();
  
  // Check if a path is active (exact match or starts with for nested routes)
  const isActivePath = (path) => {
    if (!path || !currentPath) return false;
    return currentPath === path || currentPath.startsWith(path + '/');
  };
  
  // Check if any sub-item is active (for collapsible menus)
  const hasActiveSubItem = (items) => {
    if (!items) return false;
    return items.some(item => isActivePath(item.path));
  };

  const handleNavigation = (path) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const adminMenuItems = [
    { 
      title: 'Dashboard', 
      icon: (
        <img src={Dashboard} alt="Dashboard" className="w-5 h-5 filter grayscale brightness-0" />
      ), 
      action: 'Main Dashboard',
      path: '/dashboard'
    },
    { 
      title: 'User Management', 
      icon: (
        <img src={UserManagement} alt="User Management" className="w-5 h-5 filter grayscale brightness-0" />
      ), 
      action: 'Manage Users',
      path: '/users'
    },
    { 
      title: 'Utilities', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ), 
      action: 'System Utilities',
      path: null,
      isCollapsible: true,
      items: [
        {
          title: 'Barangay Management',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          ),
          action: 'Manage Barangays',
          path: '/utilities/barangays'
        },
        {
          title: 'Utility Logs',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          ),
          action: 'View System Logs',
          path: '/utilities/logs'
        }
      ]
    },
  ];

  const forestryMenuItems = [
    { 
      title: 'Dashboard', 
      icon: (
        <img src={Dashboard} alt="Dashboard" className="w-5 h-5 filter grayscale brightness-0" />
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
      title: 'Emergency Tree Cutting', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ), 
      action: 'ETCP Permits',
      path: '/permits/ETCP'
    },
    { 
      title: 'Tree Cutting Clearance', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ), 
      action: 'TCC Permits',
      path: '/permits/TCC'
    },
    { 
      title: 'Tree Pruning', 
      icon: (
        <img src={Permit} alt="Tree Pruning" className="w-5 h-5 filter grayscale brightness-0" />
      ), 
      action: 'TP Permits',
      path: '/permits/TP'
    },
    { 
      title: 'Tree Retrieval', 
      icon: (
        <img src={Permit} alt="Tree Retrieval" className="w-5 h-5 filter grayscale brightness-0" />
      ), 
      action: 'RP Permits',
      path: '/permits/RP'
    },
  ];

  // Combine menu items with permits for both roles
  const allMenuItems = user?.role === 'admin' 
    ? [...adminMenuItems, { title: 'Permits', icon: <img src={Folders} alt="Permits" className="w-5 h-5 filter grayscale brightness-0" />, action: 'Permit Management', path: null, isCollapsible: true, items: permitMenuItems }]
    : [...forestryMenuItems, { title: 'Permits', icon: <img src={Folders} alt="Permits" className="w-5 h-5 filter grayscale brightness-0" />, action: 'Permit Management', path: null, isCollapsible: true, items: permitMenuItems }];

  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleMenu = (menuTitle) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuTitle]: !prev[menuTitle]
    }));
  };

  const renderMenuItem = (item, index) => {
    if (item.isCollapsible) {
      const isExpanded = expandedMenus[item.title] || hasActiveSubItem(item.items);
      const hasActive = hasActiveSubItem(item.items);
      
      return (
        <div key={index} className="mb-2">
          <button
            onClick={() => toggleMenu(item.title)}
            className={`w-full text-left px-4 py-3.5 transition-all duration-300 flex items-center justify-between font-bold uppercase tracking-wide text-sm border-l-4 ${
              hasActive 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-600' 
                : 'text-slate-800 hover:text-emerald-800 border-transparent hover:border-emerald-600 hover:bg-emerald-50'
            }`}
          >
            <div className="flex items-center gap-3">
              {item.icon && item.icon}
              <span>{item.title}</span>
            </div>
            <svg 
              className={`w-5 h-5 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ease-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="ml-2 mt-1 space-y-1 bg-slate-50 border-l-4 border-emerald-600 py-2">
              {item.items.map((subItem, subIndex) => {
                const isSubActive = isActivePath(subItem.path);
                return (
                  <button
                    key={subIndex}
                    onClick={() => handleNavigation(subItem.path)}
                    className={`w-full text-left px-6 py-2.5 transition-all duration-200 flex items-center gap-3 font-semibold text-sm tracking-wide ${
                      isSubActive 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'text-slate-700 hover:text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    {subItem.icon}
                    <span>{subItem.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }
    
    const isActive = isActivePath(item.path);
    
    return (
      <button
        key={index}
        onClick={() => handleNavigation(item.path)}
        className={`w-full text-left px-4 py-3.5 transition-all duration-300 flex items-center gap-3 font-bold uppercase tracking-wide text-sm border-l-4 ${
          isActive 
            ? 'bg-emerald-50 text-emerald-800 border-emerald-600' 
            : 'text-slate-800 hover:text-emerald-800 border-transparent hover:border-emerald-600 hover:bg-emerald-50'
        }`}
      >
        {item.icon}
        <span>{item.title}</span>
      </button>
    );
  };

  return (
    <aside className={`w-72 bg-white shadow-lg border-r border-slate-200 ${className}`}>
      <div className="p-4">
        <nav className="space-y-2">
          {allMenuItems.map((item, index) => renderMenuItem(item, index))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
