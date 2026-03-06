import { useState, useEffect } from 'react';
import Typewriter from '../components/Typewriter';

export default function LandingPage({ onNavigate }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 150); return () => clearTimeout(t); }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', position: 'relative', zIndex: 2 }}>

      {/* Shield with rotating rings */}
      <div className="fade-up" style={{ marginBottom: 28, position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 110, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: -24, borderRadius: '50%', border: '1px solid rgba(0,212,255,.18)', animation: 'ring-rotate 9s linear infinite' }} />
          <div style={{ position: 'absolute', inset: -12, borderRadius: '50%', border: '1px dashed rgba(0,255,157,.12)', animation: 'ring-rotate-rev 14s linear infinite' }} />
          <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(0,102,255,.1)', animation: 'ring-rotate 20s linear infinite reverse' }} />
          <div style={{ width: 86, height: 86, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(0,212,255,.18),rgba(0,102,255,.08))', border: '1.5px solid rgba(0,212,255,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, animation: 'glow-pulse 3s ease-in-out infinite', backdropFilter: 'blur(8px)' }}>
            🛡
          </div>
        </div>
      </div>

      {/* Tag line */}
      <div className="fade-up-d1" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ height: 1, width: 36, background: 'linear-gradient(to right,transparent,rgba(0,212,255,.4))' }} />
        <span style={{ fontSize: 9, color: '#00d4ff', letterSpacing: 5, textTransform: 'uppercase', opacity: .7 }}>ZTNA · SMART CITY · v2.0</span>
        <div style={{ height: 1, width: 36, background: 'linear-gradient(to left,transparent,rgba(0,212,255,.4))' }} />
      </div>

      {/* Main title */}
      <h1 className="orb neon-text fade-up-d2" style={{ fontSize: 'clamp(22px,5vw,56px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 14, textAlign: 'center', background: 'linear-gradient(135deg,#fff 0%,#00d4ff 45%,#00ff9d 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Smart City Zero-Trust<br />Secure API Gateway
      </h1>

      {/* Typewriter subtitle */}
      <div className="fade-up-d2" style={{ fontSize: 'clamp(11px,1.8vw,14px)', marginBottom: 28, letterSpacing: 1, minHeight: 22 }}>
        {ready && <Typewriter text="Centralized Security Layer for Urban Systems" speed={38} />}
      </div>

      {/* Badges */}
      <div className="fade-up-d3" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 36 }}>
        {['Zero-Trust Architecture', 'RBAC Enforced', 'AES-256 Encrypted', 'SOC2 Compliant'].map((b, i) => (
          <div key={b} style={{ background: 'rgba(0,212,255,.06)', border: '1px solid rgba(0,212,255,.18)', borderRadius: 20, padding: '5px 14px', fontSize: 10, color: '#00d4ff', letterSpacing: 1, animation: `fadeUp .5s ${.3 + i * .08}s both` }}>
            ✦ {b}
          </div>
        ))}
      </div>

      {/* CTA Buttons */}
      <div className="fade-up-d3 hero-cta" style={{ display: 'flex', gap: 14, marginBottom: 52, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn-primary" style={{ padding: '14px 38px', fontSize: 12 }} onClick={() => onNavigate('login')}>
          🔓 &nbsp;Login
        </button>
        <button className="btn-secondary" style={{ padding: '14px 38px', fontSize: 12 }} onClick={() => onNavigate('signup')}>
          ✦ &nbsp;Create Account
        </button>
      </div>

      {/* Stats */}
      <div className="fade-up-d4" style={{ display: 'flex', gap: 44, flexWrap: 'wrap', justifyContent: 'center' }}>
        {[['99.9%', 'Uptime', '#00ff9d'], ['48', 'Protected Zones', '#00d4ff'], ['5', 'API Endpoints', '#a78bfa'], ['24/7', 'Monitoring', '#ffd700']].map(([v, l, c], i) => (
          <div key={l} style={{ textAlign: 'center', animation: `counter-up .6s ${.5 + i * .1}s both` }}>
            <div className="orb" style={{ fontSize: 'clamp(18px,3vw,26px)', fontWeight: 800, color: c }}>{v}</div>
            <div style={{ fontSize: 9, color: '#334155', letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Bottom accent */}
      <div className="fade-up-d5" style={{ marginTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: .35 }}>
        <div style={{ width: 1, height: 28, background: 'linear-gradient(to bottom,#00d4ff,transparent)' }} />
        <span style={{ fontSize: 9, letterSpacing: 3, color: '#334155', textTransform: 'uppercase' }}>Secure Access</span>
      </div>
    </div>
  );
}
