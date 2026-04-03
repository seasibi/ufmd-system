import React from 'react';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import Footer from './layout/Footer';
import MainBody from './layout/MainBody';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleLogout = async () => {
    // The logout logic will be handled by the Header component
    navigate('/login');
  };

  const handleSidebarNavigation = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <div className="h-screen bg-gray-50 font-montserrat flex flex-col overflow-hidden">
      <Header onLogout={handleLogout} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar className="h-full" onNavigate={handleSidebarNavigation} />
        <MainBody />
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
