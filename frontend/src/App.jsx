import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import UserManagementPage from './components/UserManagementPage';
import TreeCuttingPermitsPage from './components/TreeCuttingPermitsPage';
import TreePruningPermitsPage from './components/TreePruningPermitsPage';
import TreeRetrievalPermitsPage from './components/TreeRetrievalPermitsPage';
import TreeCuttingPermitFormPage from './components/TreeCuttingPermitFormPage';
import TreePruningPermitFormPage from './components/TreePruningPermitFormPage';
import TreeRetrievalPermitFormPage from './components/TreeRetrievalPermitFormPage';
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
                  <TreeCuttingPermitsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/permits/TP"
              element={
                <ProtectedRoute>
                  <TreePruningPermitsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/permits/RP"
              element={
                <ProtectedRoute>
                  <TreeRetrievalPermitsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/permits/ETCP/new"
              element={
                <ProtectedRoute>
                  <TreeCuttingPermitFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/permits/TP/new"
              element={
                <ProtectedRoute>
                  <TreePruningPermitFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/permits/RP/new"
              element={
                <ProtectedRoute>
                  <TreeRetrievalPermitFormPage />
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
