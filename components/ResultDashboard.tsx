
import React, { useState, useMemo } from 'react';
import { StudentProfile, StudentResult } from '../types';

interface ResultDashboardProps {
  profile: StudentProfile;
  onLogout: () => void;
}

const ResultDashboard: React.FC<ResultDashboardProps> = ({ profile, onLogout }) => {
  const [selectedResult, setSelectedResult] = useState<StudentResult>(profile.results[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Selection states for the session/term modal
  const [tempSession, setTempSession] = useState<string | null>(profile.results[0].academicYear);

  const getGradeBadgeClass = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    if (grade.startsWith('B')) return 'bg-blue-50 text-blue-600 border-blue-100';
    if (grade.startsWith('C')) return 'bg-indigo-50 text-indigo-600 border-indigo-100';
    if (grade.startsWith('D') || grade.startsWith('E')) return 'bg-amber-50 text-amber-600 border-amber-100';
    return 'bg-red-50 text-red-600 border-red-100';
  };

  const availableSessions = useMemo(() => {
    return Array.from(new Set(profile.results.map(r => r.academicYear))).sort((a: string, b: string) => b.localeCompare(a));
  }, [profile.results]);

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    const element = document.getElementById('report-container');
    if (!element) {
      setIsDownloading(false);
      return;
    }

    const opt = {
      margin: 10,
      filename: `${profile.fullName.replace(/\s+/g, '_')}_Report.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        logging: false,
        letterRendering: true,
        backgroundColor: '#ffffff'
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // @ts-ignore
    window.html2pdf().set(opt).from(element).save().then(() => {
      setIsDownloading(false);
    }).catch((err: any) => {
      console.error("PDF Download failed:", err);
      setIsDownloading(false);
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 print:bg-white print:pb-0 overflow-x-hidden">
      {/* Interactive Page Header - Hidden on Print/PDF */}
      <div className="gradient-bg pt-10 pb-32 px-4 md:px-12 relative overflow-hidden print:hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 scale-150 rotate-12 hidden md:block">
          <i className="fas fa-university text-9xl text-white"></i>
        </div>
        
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="bg-white/20 p-1 rounded-full border border-white/30 backdrop-blur-md shrink-0">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.fullName)}&background=6366f1&color=fff&size=200`} alt="Profile" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow-lg" />
            </div>
            <div>
              <h1 className="text-xl sm:text-3xl font-bold text-white mb-1 uppercase tracking-tight line-clamp-1">{profile.fullName}</h1>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-indigo-100 text-xs sm:text-sm">
                <span className="flex items-center font-medium"><i className="fas fa-id-card mr-2 opacity-70"></i>{profile.studentId}</span>
                <span className="flex items-center font-medium"><i className="fas fa-graduation-cap mr-2 opacity-70"></i>{profile.class} {profile.arm}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white/10 hover:bg-white/20 text-white px-3 sm:px-5 py-2 rounded-xl border border-white/20 backdrop-blur-sm transition-all flex items-center justify-center font-medium text-xs sm:text-sm"
            >
              <i className="fas fa-layer-group mr-2"></i>
              History
            </button>
            <button 
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="bg-white/10 hover:bg-white/20 text-white px-3 sm:px-5 py-2 rounded-xl border border-white/20 backdrop-blur-sm transition-all flex items-center justify-center font-medium text-xs sm:text-sm disabled:opacity-50"
            >
              {isDownloading ? (
                <i className="fas fa-spinner fa-spin mr-2"></i>
              ) : (
                <i className="fas fa-file-pdf mr-2 text-red-400"></i>
              )}
              PDF
            </button>
            <button 
              onClick={() => window.print()}
              className="bg-white/10 hover:bg-white/20 text-white px-3 sm:px-5 py-2 rounded-xl border border-white/20 backdrop-blur-sm transition-all flex items-center justify-center font-medium text-xs sm:text-sm"
            >
              <i className="fas fa-print mr-2"></i>
              Print
            </button>
            <button 
              onClick={onLogout}
              className="bg-white text-indigo-600 px-4 sm:px-5 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center font-bold text-xs sm:text-sm"
            >
              <i className="fas fa-sign-out-alt mr-2"></i>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Report Container */}
      <div 
        id="report-container" 
        className="max-w-4xl mx-auto px-4 md:px-8 -mt-16 relative z-20 print:mt-0 print:max-w-none print:px-8 print:py-8 bg-white rounded-3xl shadow-xl print:shadow-none print:rounded-none overflow-visible"
      >
        {/* School Formal Header */}
        <div className="pt-20 pb-10 px-6 border-b-2 border-slate-900 text-center print:pt-10 print:pb-8">
          <div className="flex flex-col items-center">
            {/* Logo Container - Pushed down slightly more for PDF clearance */}
            <div className="w-24 h-24 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center mb-6 shadow-xl border-4 border-white">
              <i className="fas fa-university text-5xl"></i>
            </div>
            <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">EduPulse International Academy</h1>
            <p className="text-slate-600 font-bold text-[10px] uppercase tracking-[0.25em] mt-2">12 Excellence Way, Education District, Abuja, Nigeria</p>
            <div className="mt-5 inline-flex items-center px-8 py-1.5 bg-slate-100 border border-slate-200 rounded-full">
               <span className="text-[10px] font-black text-slate-700 uppercase tracking-[0.4em]">Official Student Progress Report</span>
            </div>
          </div>
        </div>

        {/* Student Data Header Block */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 p-8 border-b border-slate-100 print:bg-white print:border-slate-200 print:p-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Name</p>
            <p className="text-sm font-black text-slate-900 uppercase">{profile.fullName}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Admission No.</p>
            <p className="text-sm font-black text-indigo-600">{profile.studentId}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Class / Arm</p>
            <p className="text-sm font-black text-slate-900 uppercase">{profile.class} - {profile.arm}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Academic Session</p>
            <p className="text-sm font-black text-slate-900 uppercase">{selectedResult.academicYear}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Term</p>
            <p className="text-sm font-black text-slate-900 uppercase">{selectedResult.term}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Report Date</p>
            <p className="text-sm font-black text-slate-900 uppercase">{new Date().toLocaleDateString('en-GB')}</p>
          </div>
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-3 gap-6 p-8 print:p-8 print:py-6">
          {[
            { label: 'Term Average', value: selectedResult.gpa + '%', color: 'text-slate-900', sub: 'Class Avg: 72%' },
            { label: 'Class Position', value: selectedResult.rank.split(' / ')[0], color: 'text-slate-900', sub: `Of ${selectedResult.rank.split(' / ')[1]}` },
            { label: 'Total Score', value: selectedResult.totalScore, color: 'text-slate-900', sub: `Of ${selectedResult.obtainableScore}` }
          ].map((stat, i) => (
            <div key={i} className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-200 text-center print:bg-white print:border-slate-300">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
              <p className={`text-2xl font-black ${stat.color} my-1.5`}>{stat.value}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Grades Table */}
        <div className="px-8 pb-8 print:px-8 print:pb-6">
          <div className="border-2 border-slate-900 rounded-2xl overflow-hidden mb-8">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-900 text-white">
                <tr className="text-[11px] uppercase font-black tracking-widest">
                  <th className="px-6 py-4 print:px-5">Subject</th>
                  <th className="px-3 py-4 text-center">CA1</th>
                  <th className="px-3 py-4 text-center">CA2</th>
                  <th className="px-3 py-4 text-center">Exam</th>
                  <th className="px-3 py-4 text-center">Total</th>
                  <th className="px-4 py-4 text-center">Grade</th>
                  <th className="px-6 py-4 print:px-5">Remark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {selectedResult.grades.map((g, i) => (
                  <tr key={i} className="bg-white">
                    <td className="px-6 py-4 font-bold text-slate-800 text-xs uppercase print:px-5">{g.name}</td>
                    <td className="px-3 py-4 text-center text-slate-600 font-bold text-xs">{g.ca1}</td>
                    <td className="px-3 py-4 text-center text-slate-600 font-bold text-xs">{g.ca2}</td>
                    <td className="px-3 py-4 text-center text-slate-600 font-bold text-xs">{g.exam}</td>
                    <td className="px-3 py-4 text-center">
                      <span className="text-slate-900 font-black text-sm">{g.score}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-xl font-black text-xs border ${getGradeBadgeClass(g.grade)}`}>
                        {g.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-bold text-[10px] uppercase print:px-5">{g.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Remarks and Signatures Block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 print:grid-cols-3 print:gap-6 print:mb-6">
            <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm print:shadow-none">
              <p className="text-[10px] font-black text-slate-900 uppercase mb-4 border-b pb-2">Form Teacher's Remark</p>
              <p className="text-xs italic text-slate-700 leading-relaxed font-medium min-h-[50px]">"An exemplary student with consistent academic growth. Keep up the focus."</p>
              <div className="mt-12 border-t border-slate-300 pt-3">
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Authorized Signature</p>
              </div>
            </div>
            <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm print:shadow-none">
              <p className="text-[10px] font-black text-slate-900 uppercase mb-4 border-b pb-2">Principal's Remark</p>
              <p className="text-xs italic text-slate-700 leading-relaxed font-medium min-h-[50px]">"Strong analytical skills. Promoted with distinction. Congratulations."</p>
              <div className="mt-12 border-t border-slate-300 pt-3">
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Principal Signature</p>
              </div>
            </div>
            
            {/* University Stamp Section - Styled like a realistic rubber stamp */}
            <div className="flex items-center justify-center p-6 print:p-4">
               <div className="relative w-32 h-32 rounded-full border-4 border-red-700/30 flex flex-col items-center justify-center rotate-[-15deg] transform-gpu transition-transform hover:scale-105">
                  {/* Faded/Textured Ink Effect */}
                  <div className="absolute inset-0 rounded-full border-[6px] border-double border-red-700/20 m-1"></div>
                  <div className="text-red-700/40 text-[9px] font-black uppercase tracking-tighter text-center leading-none z-10">
                    EduPulse Academy<br/>
                    <span className="text-[12px] text-red-700/50">OFFICIAL</span><br/>
                    <span className="text-[8px]">REGISTRAR SEAL</span>
                  </div>
                  <i className="fas fa-university text-red-700/30 text-3xl mt-1"></i>
                  <div className="absolute -bottom-1 bg-white px-2 py-0.5 border border-red-700/20 text-[7px] text-red-700/40 font-black uppercase rounded">VERIFIED</div>
               </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="text-center mt-8 py-6 border-t border-slate-100 print:mt-4 print:py-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">EduPulse School Management System — Secured Academic Transcript</p>
          </div>
        </div>
      </div>

      {/* Select Result Modal - Only for interactive UI */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 print:hidden">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="gradient-bg px-8 py-6 text-white shrink-0">
              <h3 className="text-xl font-black uppercase tracking-tight">Academic History</h3>
              <p className="text-indigo-100 text-[10px] font-bold uppercase tracking-widest mt-1">Select Report Period</p>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {availableSessions.map(session => (
                <div key={session} className="space-y-2">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">{session}</p>
                  <div className="grid grid-cols-1 gap-2">
                    {profile.results.filter(r => r.academicYear === session).map(result => (
                      <button
                        key={result.id}
                        onClick={() => { setSelectedResult(result); setIsModalOpen(false); }}
                        className={`w-full text-left px-5 py-4 rounded-2xl border-2 transition-all group ${
                          selectedResult.id === result.id 
                          ? 'border-indigo-500 bg-indigo-50' 
                          : 'border-slate-50 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-black text-xs text-slate-700 uppercase">{result.term}</span>
                          {selectedResult.id === result.id ? (
                            <i className="fas fa-check-circle text-indigo-500"></i>
                          ) : (
                            <i className="fas fa-chevron-right text-slate-300 group-hover:text-indigo-400 text-[10px]"></i>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        
        @media print {
          body { background: white !important; -webkit-print-color-adjust: exact; }
          #report-container { 
            margin-top: 0 !important; 
            box-shadow: none !important; 
            border: none !important;
            padding: 0 !important;
            width: 100% !important;
          }
          table { page-break-inside: avoid; }
        }
      `}</style>
    </div>
  );
};

export default ResultDashboard;
