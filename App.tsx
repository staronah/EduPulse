
import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginPage from './components/LoginPage';
import ResultDashboard from './components/ResultDashboard';
import { AppState, StudentProfile } from './types';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.SPLASH);
  const [currentUser, setCurrentUser] = useState<StudentProfile | null>(null);

  const handleSplashComplete = () => {
    setCurrentState(AppState.LOGIN);
  };

  const handleLoginSuccess = (profile: StudentProfile) => {
    setCurrentUser(profile);
    setCurrentState(AppState.RESULT);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentState(AppState.LOGIN);
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-600">
      {currentState === AppState.SPLASH && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}
      
      {currentState === AppState.LOGIN && (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      )}
      
      {currentState === AppState.RESULT && currentUser && (
        <ResultDashboard profile={currentUser} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
