import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import BarangayManagement from './BarangayManagement';
import Footer from './layout/Footer';
import PageTransition from './common/PageTransition';

const BarangayManagementPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    navigate('/login');
  };

  const handleSidebarNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen font-montserrat flex flex-col" style={{ backgroundColor: '#F8FAFC' }}>
      <Header onLogout={handleLogout} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onNavigate={handleSidebarNavigation} currentPath={location.pathname} />
        <main className="flex-1 overflow-auto">
          <PageTransition>
            <div className="min-h-full">
              <BarangayManagement />
            </div>
          </PageTransition>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default BarangayManagementPage;
