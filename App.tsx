
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Finance from './pages/Finance';
import Login from './pages/Login';
import { User, UserRole } from './types';

// Define the interface for PrivateRoute props to explicitly include children
interface PrivateRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

// Simple PrivateRoute component using React.FC to ensure children are correctly handled
const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, allowedRoles }) => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return <Navigate to="/login" />;
  
  const user: User = JSON.parse(userStr);
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return <Layout userRole={user.role} userName={user.name}>{children}</Layout>;
};

const ClassesPlaceholder = () => (
  <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
    <h2 className="text-xl font-bold text-slate-700">Agenda de Aulas</h2>
    <p className="text-slate-500">Módulo em desenvolvimento para gerenciar calendários.</p>
  </div>
);

const ReportsPlaceholder = () => (
  <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
    <h2 className="text-xl font-bold text-slate-700">Relatórios Gerenciais</h2>
    <p className="text-slate-500">Exportação de dados e BI da escola.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <PrivateRoute allowedRoles={[UserRole.ADMIN, UserRole.TEACHER]}>
            <Dashboard />
          </PrivateRoute>
        } />
        
        <Route path="/students" element={
          <PrivateRoute>
            <Students />
          </PrivateRoute>
        } />
        
        <Route path="/classes" element={
          <PrivateRoute>
            <ClassesPlaceholder />
          </PrivateRoute>
        } />
        
        <Route path="/finance" element={
          <PrivateRoute allowedRoles={[UserRole.ADMIN, UserRole.PARENT]}>
            <Finance />
          </PrivateRoute>
        } />
        
        <Route path="/reports" element={
          <PrivateRoute allowedRoles={[UserRole.ADMIN]}>
            <ReportsPlaceholder />
          </PrivateRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
