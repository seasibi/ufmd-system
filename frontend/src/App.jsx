import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import UserManagementPage from './components/UserManagementPage';
import PermitForm from './components/PermitForm';
import PermitTable from './components/PermitTable';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/users" 
              element={
                <ProtectedRoute>
                  <UserManagementPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/permits/ETCP" 
              element={
                <ProtectedRoute>
                  <PermitTable permitType="ETCP" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/permits/TP" 
              element={
                <ProtectedRoute>
                  <PermitTable permitType="TP" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/permits/RP" 
              element={
                <ProtectedRoute>
                  <PermitTable permitType="RP" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/permits/ETCP/new" 
              element={
                <ProtectedRoute>
                  <PermitForm permitType="ETCP" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/permits/TP/new" 
              element={
                <ProtectedRoute>
                  <PermitForm permitType="TP" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/permits/RP/new" 
              element={
                <ProtectedRoute>
                  <PermitForm permitType="RP" />
                </ProtectedRoute>
              } 
            />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
