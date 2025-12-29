
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified login for demo
    const user = { 
      name: 'EduBoost Admin', 
      email, 
      role: UserRole.ADMIN 
    };
    localStorage.setItem('user', JSON.stringify(user));
    navigate('/');
  };

  const loginAs = (role: UserRole, name: string) => {
    const user = { name, email: `${role.toLowerCase()}@example.com`, role };
    localStorage.setItem('user', JSON.stringify(user));
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg">E</div>
          <h1 className="text-3xl font-bold text-slate-800">Bem-vindo ao EduBoost</h1>
          <p className="text-slate-500 mt-2">Sua escola de reforço em outro nível.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">E-mail</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="exemplo@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Senha</label>
              <input 
                type="password" 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all"
            >
              Entrar no Sistema
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100">
            <p className="text-center text-xs text-slate-400 uppercase font-bold tracking-widest mb-4">Acesso Rápido para Teste</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => loginAs(UserRole.ADMIN, 'Admin Rodrigo')} className="text-[10px] font-bold py-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-100">ADMIN</button>
              <button onClick={() => loginAs(UserRole.TEACHER, 'Prof. Carlos')} className="text-[10px] font-bold py-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-100">PROFESSOR</button>
              <button onClick={() => loginAs(UserRole.PARENT, 'Sra. Maria')} className="text-[10px] font-bold py-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-100">RESPONSÁVEL</button>
              <button onClick={() => loginAs(UserRole.STUDENT, 'João Silva')} className="text-[10px] font-bold py-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-100">ALUNO</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
