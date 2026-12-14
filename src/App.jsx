import { useState, useEffect } from 'react';
import { sampleUser, clearLegacyDemoData } from './utils/demoSession';
import { GLOBAL_CSS } from './utils/globalStyles';
import CyberBackground, { Particles, MatrixRain } from './components/CyberBackground';
import LandingPage from './pages/LandingPage';
import DemoRoles from './pages/DemoRoles';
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

  useEffect(() => {
    try { clearLegacyDemoData(window.localStorage); } catch { /* Storage can be disabled. */ }
  }, []);

  const start = (role) => {
    const sample = sampleUser(role);
    if (!sample) return;
    setUser(sample);
    setPage('dashboard');
  };

  const logout = () => {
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
      {page === 'roles' && <DemoRoles onStart={start} onBack={() => setPage('landing')} />}
      {page === 'dashboard' && user && <Dashboard user={user} onLogout={logout} />}
    </>
  );
}
