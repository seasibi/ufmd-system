import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import MainBody from './layout/MainBody';
import Footer from './layout/Footer';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    // The logout logic will be handled by the Header component
    navigate('/login');
  };

  return (
    <div className="h-screen bg-gray-50 font-montserrat flex flex-col overflow-hidden">
      <Header onLogout={handleLogout} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar className="h-full" />
        <MainBody />
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
