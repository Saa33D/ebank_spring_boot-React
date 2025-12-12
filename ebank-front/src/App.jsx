import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Login from './pages/Login';
import ChangePassword from './pages/ChangePassword';
import ClientDashboard from './pages/client/ClientDashboard';
import Transfer from './pages/client/Transfer';
import ClientManagement from './pages/admin/ClientManagement';
import AccountManagement from './pages/admin/AccountManagement';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            {/* Default redirect based on role */}
            <Route index element={<Navigate replace to="/dashboard" />} />
            
            {/* Change password - accessible to all authenticated users */}
            <Route path="change-password" element={<ChangePassword />} />
            
            {/* Client routes */}
            <Route path="client/dashboard" element={
              <ProtectedRoute requiredRole="CLIENT">
                <ClientDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="client/transfer" element={
              <ProtectedRoute requiredRole="CLIENT">
                <Transfer />
              </ProtectedRoute>
            } />
            
            {/* Admin routes */}
            <Route path="admin/clients" element={
              <ProtectedRoute requiredRole="AGENT_GUICHET">
                <ClientManagement />
              </ProtectedRoute>
            } />
            
            <Route path="admin/accounts" element={
              <ProtectedRoute requiredRole="AGENT_GUICHET">
                <AccountManagement />
              </ProtectedRoute>
            } />
            
            {/* Dashboard redirect */}
            <Route path="dashboard" element={<Navigate replace to="/client/dashboard" />} />
          </Route>
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
