
import React, { useState } from 'react';
import { MOCK_STUDENTS } from '../constants';
import { StudentProfile } from '../types';

interface LoginPageProps {
  onLoginSuccess: (student: StudentProfile) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [studentId, setStudentId] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const profile = MOCK_STUDENTS[studentId.trim().toUpperCase()];
      if (profile) {
        onLoginSuccess(profile);
      } else {
        setError('Incorrect Admission Number. (Try: STU/2024/001)');
      }
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative z-10 border border-slate-100">
        <div className="gradient-bg h-40 flex flex-col items-center justify-center text-white p-6 relative">
          <div className="bg-white/10 p-4 rounded-3xl backdrop-blur-md border border-white/20 mb-3">
            <i className="fas fa-id-badge text-3xl"></i>
          </div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em]">Student Login</h2>
        </div>
        
        <div className="p-8 md:p-10 -mt-8 bg-white rounded-t-[2.5rem]">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Access Results</h2>
            <p className="text-slate-500 mt-2 text-sm font-medium italic">Check your terminal performance & session report</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="student-id" className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Admission Number</label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                  <i className="fas fa-fingerprint text-lg"></i>
                </span>
                <input
                  id="student-id"
                  type="text"
                  placeholder="e.g. STU/2024/001"
                  className={`block w-full pl-12 pr-4 py-4.5 bg-slate-50 rounded-2xl border-2 ${error ? 'border-red-500 bg-red-50 text-red-900' : 'border-slate-100 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5'} outline-none transition-all duration-300 font-bold placeholder:font-medium placeholder:text-slate-300`}
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="mt-4 p-3 bg-red-50 rounded-xl flex items-center gap-3 animate-head-shake">
                  <i className="fas fa-exclamation-triangle text-red-500"></i>
                  <p className="text-[11px] font-bold text-red-600 uppercase tracking-tight">{error}</p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full gradient-bg text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center disabled:opacity-70 disabled:transform-none"
            >
              {isLoading ? (
                <i className="fas fa-circle-notch fa-spin text-2xl"></i>
              ) : (
                <>
                  Enter Portal
                  <i className="fas fa-chevron-right ml-3 text-xs"></i>
                </>
              )}
            </button>
          </form>

          <div className="mt-12 flex flex-col items-center gap-2">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Powered by Nigerian EdTech Solution</p>
            <div className="flex gap-4">
               <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
               <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
               <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Visual background element */}
      <div className="fixed -bottom-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed -top-32 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default LoginPage;
