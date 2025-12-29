
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import StatCard from '../components/StatCard';
import { Icons } from '../constants';

const data = [
  { name: 'Jan', receita: 4000, alunos: 24 },
  { name: 'Fev', receita: 3000, alunos: 28 },
  { name: 'Mar', receita: 5000, alunos: 35 },
  { name: 'Abr', receita: 4500, alunos: 40 },
  { name: 'Mai', receita: 6200, alunos: 45 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Bem-vindo, Administrador!</h1>
        <p className="text-slate-500">Aqui está o resumo da sua escola hoje.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total de Alunos" 
          value="45" 
          icon={<Icons.Users />} 
          trend={{ value: 12, isUp: true }}
          colorClass="bg-blue-500"
        />
        <StatCard 
          label="Aulas Hoje" 
          value="8" 
          icon={<Icons.Calendar />} 
          colorClass="bg-purple-500"
        />
        <StatCard 
          label="Pagamentos Pendentes" 
          value="R$ 2.450" 
          icon={<Icons.Finance />} 
          trend={{ value: 5, isUp: false }}
          colorClass="bg-red-500"
        />
        <StatCard 
          label="Receita Mensal" 
          value="R$ 15.200" 
          icon={<Icons.Dashboard />} 
          trend={{ value: 18, isUp: true }}
          colorClass="bg-green-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Crescimento de Receita</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRec" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="receita" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRec)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Novos Alunos por Mês</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="alunos" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Próximas Aulas</h3>
          <button className="text-blue-600 text-sm font-semibold hover:underline">Ver todas</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-sm uppercase tracking-wider">
                <th className="pb-4 font-semibold">Aluno</th>
                <th className="pb-4 font-semibold">Disciplina</th>
                <th className="pb-4 font-semibold">Horário</th>
                <th className="pb-4 font-semibold">Professor</th>
                <th className="pb-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { name: 'Beatriz Costa', subject: 'Matemática', time: '14:00', teacher: 'Carlos A.', status: 'Confirmado' },
                { name: 'Lucas Gabriel', subject: 'Português', time: '15:30', teacher: 'Juliana M.', status: 'Aguardando' },
                { name: 'Mariana Lima', subject: 'Inglês', time: '17:00', teacher: 'Juliana M.', status: 'Confirmado' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                        {row.name.charAt(0)}
                      </div>
                      <span className="font-medium text-slate-700">{row.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-slate-600">{row.subject}</td>
                  <td className="py-4 text-slate-600 font-mono text-sm">{row.time}</td>
                  <td className="py-4 text-slate-600">{row.teacher}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${row.status === 'Confirmado' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
