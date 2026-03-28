import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import UserManagement from '../UserManagement.jsx';

const MainBody = () => {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');

  const getWelcomeMessage = (role) => {
    return role === 'admin' 
      ? 'Welcome to Admin Dashboard' 
      : 'Welcome to Forestry Dashboard';
  };

  const adminCards = [
    { title: 'User Management', description: 'Manage system users and permissions', action: 'Manage Users' },
  ];

  const forestryCards = [
    { title: 'Field Data', description: 'Manage forestry field data', action: 'View Data' },
    { title: 'Reports', description: 'Generate forestry reports', action: 'Generate Report' },
    { title: 'Maps', description: 'View forestry maps', action: 'View Maps' },
    { title: 'Tasks', description: 'Manage assigned tasks', action: 'My Tasks' },
  ];

  const cards = user?.role === 'admin' ? adminCards : forestryCards;

  const handleCardClick = (title) => {
    if (title === 'User Management') {
      setCurrentView('user-management');
    }
  };

  if (currentView === 'user-management') {
    return <UserManagement />;
  }

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {getWelcomeMessage(user?.role)}
        </h2>
        <p className="text-gray-600 text-lg">
          Hello, {user?.username}! You are logged in as a {user?.role}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 transition-transform cursor-pointer"
            onClick={() => handleCardClick(card.title)}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{card.title}</h3>
            <p className="text-gray-600 mb-4">{card.description}</p>
            <button 
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
              style={{
                backgroundColor: '#16a34a'
              }}
            >
              {card.action}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default MainBody;
