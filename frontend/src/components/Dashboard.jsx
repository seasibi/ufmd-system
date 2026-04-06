import React from 'react';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import Footer from './layout/Footer';
import MainBody from './layout/MainBody';
import PageTransition from './common/PageTransition';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate, useLocation } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const handleLogout = async () => {
    navigate('/login');
  };

  const handleSidebarNavigation = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <div className="min-h-screen font-montserrat flex flex-col" style={{ backgroundColor: '#F8FAFC' }}>
      <Header onLogout={handleLogout} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onNavigate={handleSidebarNavigation} currentPath={location.pathname} />
        <main className="flex-1 overflow-auto">
          <PageTransition>
            <div className="min-h-full">
              <MainBody />
            </div>
          </PageTransition>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
