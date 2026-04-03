import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import UserManagement from '../UserManagement.jsx';
import PermitTable from '../PermitTable.jsx';

const MainBody = () => {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');

  const getWelcomeMessage = (role) => {
    return role === 'admin' 
      ? 'Welcome to Admin Dashboard' 
      : 'Welcome to Forestry Dashboard';
  };

  if (currentView === 'user-management') {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">User Management</h2>
          <p className="text-gray-600 text-lg">Manage system users and permissions</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <UserManagement />
        </div>
      </div>
    );
  }

  if (currentView === 'permits-ETCP') {
    return (
      <div className="flex-1 overflow-auto p-6">
        <PermitTable permitType="ETCP" />
      </div>
    );
  }

  if (currentView === 'permits-TP') {
    return (
      <div className="flex-1 overflow-auto p-6">
        <PermitTable permitType="TP" />
      </div>
    );
  }

  if (currentView === 'permits-RP') {
    return (
      <div className="flex-1 overflow-auto p-6">
        <PermitTable permitType="RP" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {getWelcomeMessage(user?.role)}
        </h2>
        <p className="text-gray-600 text-lg">
          Hello, {user?.first_name}! You are logged in as a {user?.role}.
        </p>
      </div>
    </div>
  );
};

export default MainBody;
