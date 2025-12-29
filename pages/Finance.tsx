
import React from 'react';
import { MOCK_PAYMENTS, MOCK_STUDENTS } from '../services/mockData';
import { PaymentStatus } from '../types';
import { Icons } from '../constants';

const Finance: React.FC = () => {
  const getStudentName = (id: string) => MOCK_STUDENTS.find(s => s.id === id)?.name || 'N/A';

  const statusColors = {
    [PaymentStatus.PAID]: 'bg-green-100 text-green-700',
    [PaymentStatus.PENDING]: 'bg-yellow-100 text-yellow-700',
    [PaymentStatus.OVERDUE]: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Financeiro</h1>
          <p className="text-slate-500">Acompanhe as mensalidades e o fluxo de caixa.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-slate-50">
            Exportar PDF
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 shadow-sm hover:bg-blue-700">
            <Icons.Plus />
            Nova Cobrança
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Total Recebido (Mês)</p>
          <p className="text-2xl font-bold text-green-600">R$ 12.450,00</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Pendente</p>
          <p className="text-2xl font-bold text-amber-500">R$ 3.200,00</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Em Atraso</p>
          <p className="text-2xl font-bold text-red-600">R$ 1.150,00</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-semibold">Aluno</th>
              <th className="px-6 py-4 font-semibold">Descrição</th>
              <th className="px-6 py-4 font-semibold">Valor</th>
              <th className="px-6 py-4 font-semibold">Vencimento</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {MOCK_PAYMENTS.map((payment) => (
              <tr key={payment.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">
                  {getStudentName(payment.studentId)}
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {payment.description}
                </td>
                <td className="px-6 py-4 font-semibold text-slate-800">
                  R$ {payment.amount.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {new Date(payment.dueDate).toLocaleDateString('pt-BR')}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${statusColors[payment.status]}`}>
                    {payment.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold">
                    Enviar Lembrete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Finance;
