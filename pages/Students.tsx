
import React, { useState } from 'react';
import { MOCK_STUDENTS } from '../services/mockData';
import { Icons } from '../constants';
import { generateStudentSummary } from '../services/geminiService';

const Students: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [summary, setSummary] = useState('');
  const [loadingSummary, setLoadingSummary] = useState(false);

  const filteredStudents = MOCK_STUDENTS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSummarize = async (student: any) => {
    setSelectedStudent(student);
    setLoadingSummary(true);
    setSummary('');
    
    // Simulate some academic context for the AI
    const context = `Aluno do ${student.grade} na escola ${student.school}. Estuda ${student.subjects.join(', ')}. Notas recentes: 8.5 em Português e 6.0 em Matemática.`;
    const result = await generateStudentSummary(student.name, context);
    
    setSummary(result || '');
    setLoadingSummary(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Gerenciamento de Alunos</h1>
          <p className="text-slate-500">Cadastre, edite e acompanhe o desempenho dos alunos.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 shadow-sm hover:bg-blue-700 transition-all">
          <Icons.Plus />
          Novo Aluno
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-50">
          <div className="relative max-w-sm">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <Icons.Search />
            </span>
            <input 
              type="text" 
              placeholder="Buscar aluno..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Aluno</th>
                <th className="px-6 py-4 font-semibold">Série / Escola</th>
                <th className="px-6 py-4 font-semibold">Disciplinas</th>
                <th className="px-6 py-4 font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{student.name}</p>
                        <p className="text-xs text-slate-500">{student.age} anos</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">{student.grade}</p>
                    <p className="text-xs text-slate-500">{student.school}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {student.subjects.map(sub => (
                        <span key={sub} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-medium">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleSummarize(student)}
                        className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors title='Resumo IA'"
                      >
                        <Icons.Sparkles />
                      </button>
                      <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Summary Sidebar/Modal Overlay */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-20 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-8 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Icons.Sparkles /> Insights de {selectedStudent.name}
              </h2>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="p-2 hover:bg-slate-100 rounded-full"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="text-sm font-bold text-blue-800 mb-2 uppercase tracking-wide">Relatório Inteligente (Gemini)</h3>
                {loadingSummary ? (
                  <div className="flex flex-col items-center py-8">
                    <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="mt-4 text-sm text-blue-600">Analisando desempenho...</p>
                  </div>
                ) : (
                  <p className="text-slate-700 leading-relaxed italic">
                    "{summary}"
                  </p>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wide">Histórico de Aulas</h3>
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-3 border-l-2 border-slate-100 pl-4 pb-4">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 -ml-[21px]"></div>
                      <div>
                        <p className="text-sm font-semibold">Aula de Matemática</p>
                        <p className="text-xs text-slate-500">12 de Maio, 2024 • Prof. Carlos</p>
                        <p className="text-sm text-slate-600 mt-1">Ótimo foco em geometria hoje.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
