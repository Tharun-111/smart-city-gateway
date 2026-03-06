import { useState, useEffect } from 'react';
import { LS } from './utils/storage';
import { GLOBAL_CSS } from './utils/globalStyles';
import CyberBackground, { Particles, MatrixRain } from './components/CyberBackground';
import LandingPage from './pages/LandingPage';
import SignupPage  from './pages/SignupPage';
import LoginPage   from './pages/LoginPage';
import Dashboard   from './pages/Dashboard';

// Inject global styles once
function InjectStyles() {
  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
    return () => { try { document.head.removeChild(el); } catch {} };
  }, []);
  return null;
}

export default function App() {
  const [page, setPage] = useState('landing');
  const [user, setUser] = useState(null);

  // Persist session
  useEffect(() => {
    const u = LS.get('sc_user');
    const t = LS.get('sc_token');
    if (u && t) { setUser(u); setPage('dashboard'); }
  }, []);

  const logout = () => {
    LS.del('sc_token');
    LS.del('sc_user');
    setUser(null);
    setPage('landing');
  };

  return (
    <>
      <InjectStyles />
      <CyberBackground />
      <Particles />
      <MatrixRain />
      <div className="scan-line" />

      {page === 'landing'   && <LandingPage onNavigate={setPage} />}
      {page === 'signup'    && <SignupPage  onNavigate={setPage} />}
      {page === 'login'     && <LoginPage  onNavigate={setPage} onLogin={setUser} />}
      {page === 'dashboard' && user && <Dashboard user={user} onLogout={logout} />}
    </>
  );
}
