
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Icons } from '../constants';
import { UserRole } from '../types';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-blue-600 text-white shadow-md' 
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

interface LayoutProps {
  children: React.ReactNode;
  userRole?: UserRole;
  userName?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, userRole, userName }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { to: '/', icon: <Icons.Dashboard />, label: 'Dashboard', roles: [UserRole.ADMIN, UserRole.TEACHER] },
    { to: '/students', icon: <Icons.Users />, label: 'Alunos', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.PARENT] },
    { to: '/classes', icon: <Icons.Calendar />, label: 'Aulas', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.PARENT] },
    { to: '/finance', icon: <Icons.Finance />, label: 'Financeiro', roles: [UserRole.ADMIN, UserRole.PARENT] },
    { to: '/reports', icon: <Icons.FileText />, label: 'Relatórios', roles: [UserRole.ADMIN] },
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(userRole || UserRole.STUDENT));

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-200 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">E</div>
          {isSidebarOpen && <span className="font-bold text-xl text-slate-800">EduBoost</span>}
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {filteredItems.map(item => (
            <SidebarItem 
              key={item.to}
              to={item.to} 
              icon={item.icon} 
              label={isSidebarOpen ? item.label : ''} 
              active={location.pathname === item.to}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <Icons.Logout />
            {isSidebarOpen && <span className="font-medium">Sair</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-100 rounded-md text-slate-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">{userName}</p>
              <p className="text-xs text-slate-500 capitalize">{userRole?.toLowerCase()}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
              <img src={`https://picsum.photos/seed/${userName}/100`} alt="Avatar" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
