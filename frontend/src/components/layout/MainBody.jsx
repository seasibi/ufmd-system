import React from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import DashboardCard from '../common/DashboardCard.jsx';

const MainBody = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const getWelcomeMessage = (role) => {
    return role === 'admin' 
      ? 'Admin Dashboard' 
      : 'Forestry Dashboard';
  };

  return (
    <div className="min-h-full" style={{ backgroundColor: '#F8FAFC' }}>
      {/* Page Header - Forest Light Style */}
      <div className="bg-white shadow-md p-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 rounded-xl" style={{ backgroundColor: '#D1FAE5' }}>
            <svg className="w-8 h-8" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              {getWelcomeMessage(user?.role)}
            </h2>
            <p className="text-slate-600 font-medium text-lg">
              Welcome back, <span style={{ color: '#059669' }} className="font-bold">{user?.first_name} {user?.last_name}</span>!
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="p-8 space-y-8">

        {/* Quick Actions - Forest Light Style */}
        <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#D1FAE5' }}>
              <svg className="w-5 h-5" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 tracking-tight">Quick Actions</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button 
              onClick={() => navigate('/permits/ETCP/new')}
              className="text-white px-5 py-4 rounded-xl font-semibold tracking-tight transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Emergency Tree Cutting
            </button>
            
            <button 
              onClick={() => navigate('/permits/TCC/new')}
              className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-4 rounded-xl font-semibold tracking-tight transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Tree Cutting Clearance
            </button>
            
            <button 
              onClick={() => navigate('/permits/TP/new')}
              className="bg-white hover:bg-slate-50 text-slate-700 px-5 py-4 rounded-xl font-semibold tracking-tight transition-all shadow-md hover:shadow-lg border-2 border-slate-200 flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
              </svg>
              Tree Pruning
            </button>
            
            <button 
              onClick={() => navigate('/permits/RP/new')}
              className="bg-white hover:bg-slate-50 text-slate-700 px-5 py-4 rounded-xl font-semibold tracking-tight transition-all shadow-md hover:shadow-lg border-2 border-slate-200 flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Tree Retrieval
            </button>
          </div>
        </div>
        </div>  

        {/* Permit Overview Cards - Forest Light Style */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#D1FAE5' }}>
              <svg className="w-5 h-5" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 tracking-tight">Permit Overview</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Emergency Tree Cutting - Emerald accent */}
            <div 
              onClick={() => navigate('/permits/ETCP')}
              className="rounded-xl p-5 cursor-pointer hover:shadow-md transition-all hover:-translate-y-1" 
              style={{ backgroundColor: '#f1f5f9', borderLeft: '4px solid #059669' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Emergency Cutting</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">24</p>
                  <p className="text-xs font-medium mt-1" style={{ color: '#059669' }}>View permits →</p>
                </div>
                <div className="p-3 rounded-xl" style={{ backgroundColor: '#D1FAE5' }}>
                  <svg className="w-6 h-6" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Tree Cutting Clearance - Slate accent */}
            <div 
              onClick={() => navigate('/permits/TCC')}
              className="rounded-xl p-5 cursor-pointer hover:shadow-md transition-all hover:-translate-y-1" 
              style={{ backgroundColor: '#f1f5f9', borderLeft: '4px solid #475569' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cutting Clearance</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">21</p>
                  <p className="text-xs font-medium mt-1" style={{ color: '#475569' }}>View permits →</p>
                </div>
                <div className="p-3 rounded-xl" style={{ backgroundColor: '#e2e8f0' }}>
                  <svg className="w-6 h-6" style={{ color: '#475569' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Tree Pruning */}
            <div 
              onClick={() => navigate('/permits/TP')}
              className="rounded-xl p-5 cursor-pointer hover:shadow-md transition-all hover:-translate-y-1" 
              style={{ backgroundColor: '#f1f5f9', borderLeft: '4px solid #059669' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tree Pruning</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">28</p>
                  <p className="text-xs font-medium mt-1" style={{ color: '#059669' }}>View permits →</p>
                </div>
                <div className="p-3 rounded-xl" style={{ backgroundColor: '#D1FAE5' }}>
                  <svg className="w-6 h-6" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Tree Retrieval */}
            <div 
              onClick={() => navigate('/permits/RP')}
              className="rounded-xl p-5 cursor-pointer hover:shadow-md transition-all hover:-translate-y-1" 
              style={{ backgroundColor: '#f1f5f9', borderLeft: '4px solid #059669' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tree Retrieval</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">11</p>
                  <p className="text-xs font-medium mt-1" style={{ color: '#059669' }}>View permits →</p>
                </div>
                <div className="p-3 rounded-xl" style={{ backgroundColor: '#D1FAE5' }}>
                  <svg className="w-6 h-6" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainBody;
