import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Layout from './components/Layout';
import StudentPortal from './pages/StudentPortal';
import WardenPortal from './pages/WardenPortal';
import GatekeeperPortal from './pages/GatekeeperPortal';
import AdminPortal from './pages/AdminPortal';
import HowItWorksPage from './pages/HowItWorksPage';

const AppContent = () => {
  const { user } = useApp();
  const [view, setView] = useState<'LANDING' | 'AUTH' | 'HOW_IT_WORKS'>('LANDING');

  // If user is logged in, show their respective dashboard inside Layout
  if (user) {
    return (
      <Layout>
        {user.role === 'STUDENT' && <StudentPortal />}
        {user.role === 'WARDEN' && <WardenPortal />}
        {user.role === 'GATEKEEPER' && <GatekeeperPortal />}
        {user.role === 'ADMIN' && <AdminPortal />}
      </Layout>
    );
  }

  // Non-authenticated routing
  if (view === 'AUTH') {
    return <AuthPage onBack={() => setView('LANDING')} />;
  }

  if (view === 'HOW_IT_WORKS') {
      return <HowItWorksPage onBack={() => setView('LANDING')} />;
  }

  return <LandingPage onLoginClick={() => setView('AUTH')} onHowItWorksClick={() => setView('HOW_IT_WORKS')} />;
};

const App = () => {
  return (
    <AppProvider children={<AppContent />} />
  );
};

export default App;
