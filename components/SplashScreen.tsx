
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(onComplete, 800);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center gradient-bg transition-opacity duration-1000 ${fade ? 'opacity-0' : 'opacity-100'}`}>
      <div className="text-center">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-white/20 rounded-full animate-ping scale-125"></div>
          <div className="relative bg-white text-indigo-600 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/50 transform rotate-3">
            <i className="fas fa-landmark text-4xl"></i>
          </div>
        </div>
        <h1 className="text-white text-5xl font-black tracking-tighter mb-1 uppercase">EduPulse</h1>
        <p className="text-emerald-300 text-xs font-black tracking-[0.3em] uppercase mb-8">Nigerian School Portal</p>
        
        <div className="flex flex-col items-center gap-4">
          <div className="flex justify-center space-x-1.5">
            <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce"></div>
          </div>
          <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mt-4">Secure Terminal Result System</p>
        </div>
      </div>
      
      {/* Decorative patterns */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 flex">
        <div className="h-full w-1/3 bg-emerald-500/50"></div>
        <div className="h-full w-1/3 bg-white/50"></div>
        <div className="h-full w-1/3 bg-emerald-500/50"></div>
      </div>
    </div>
  );
};

export default SplashScreen;
