import React from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';

const Sidebar = ({ className = "" }) => {
  const { user } = useAuth();

  const adminMenuItems = [
    { title: 'User Management', icon: '👥', action: 'Manage Users' },
  ];

  const forestryMenuItems = [
    { title: 'Field Data', icon: '🌲', action: 'View Data' },
    { title: 'Reports', icon: '📊', action: 'Generate Report' },
    { title: 'Maps', icon: '🗺️', action: 'View Maps' },
    { title: 'Tasks', icon: '✅', action: 'My Tasks' },
  ];

  const menuItems = user?.role === 'admin' ? adminMenuItems : forestryMenuItems;

  return (
    <aside className={`w-64 bg-white shadow-lg h-screen ${className}`}>
      <div className="p-6">
        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-3"
            >
              <span className="text-xl">{item.icon}</span>
              <div>
                <div className="font-medium text-gray-800">{item.title}</div>
                <div className="text-sm text-gray-600">{item.action}</div>
              </div>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
