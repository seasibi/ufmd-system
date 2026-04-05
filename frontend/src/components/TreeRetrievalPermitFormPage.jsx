import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import PermitForm from './PermitForm';
import Footer from './layout/Footer';

const TreeRetrievalPermitFormPage = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    // The logout logic will be handled by the Header component
    navigate('/login');
  };

  const handleSidebarNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="h-screen bg-gray-50 font-montserrat flex flex-col overflow-hidden">
      <Header onLogout={handleLogout} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar className="h-full" onNavigate={handleSidebarNavigation} />
        <div className="flex-1 overflow-auto p-6">
          <PermitForm permitType="RP" />
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default TreeRetrievalPermitFormPage;
