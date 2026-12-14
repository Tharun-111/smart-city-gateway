import { useState, useEffect } from 'react';

export default function ZeroTrustModal({ api, role, allowed, onComplete, onClose }) {
  const [step, setStep] = useState(0);

  const steps = [
    { icon: '🔑', label: 'Checking Sample Session',            ms: 700 },
    { icon: '👤', label: 'Checking Role-Based Access',     ms: 750 },
    { icon: '⚡', label: 'Simulating Rate Limit Check',     ms: 600 },
    { icon: '📝', label: 'Logging Request to Audit Trail', ms: 500 },
    {
      icon: allowed ? '✅' : '🚫',
      label: allowed ? 'Access Granted' : 'Access Denied — Insufficient Permissions',
      ms: 0,
    },
  ];

  useEffect(() => {
    let t;
    const go = (i) => {
      if (i >= steps.length - 1) { setStep(steps.length - 1); return; }
      t = setTimeout(() => { setStep(i + 1); go(i + 1); }, steps[i].ms);
    };
    go(0);
    return () => clearTimeout(t);
  }, []);

  const done = step === steps.length - 1;
  const pct = (step / (steps.length - 1)) * 100;

  return (
    <div
      className="modal-wrap"
      style={{ position: 'fixed', inset: 0, background: 'rgba(2,8,23,.92)', backdropFilter: 'blur(14px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 16px', animation: 'fadeIn .25s ease' }}
    >
      <div className="glass-strong fade-up modal-box" style={{ width: '100%', maxWidth: 500, padding: '36px 32px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: 'rgba(0,212,255,.1)', border: '1px solid rgba(0,212,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, animation: 'glow-pulse 2s ease-in-out infinite' }}>
            🛡
          </div>
          <div>
            <div className="orb" style={{ fontSize: 13, color: '#00d4ff', fontWeight: 700 }}>Zero-Trust Verification</div>
            <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>API: {api} · Role: {role}</div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,.05)', marginBottom: 20, overflow: 'hidden' }}>
          <div style={{ height: '100%', borderRadius: 2, background: 'linear-gradient(to right,#00d4ff,#00ff9d)', transition: 'width .6s ease', width: `${pct}%` }} />
        </div>

        {/* Steps */}
        <div style={{ marginBottom: 22 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderRadius: 10, marginBottom: 6,
              background: i < step ? 'rgba(0,255,157,.06)' : i === step ? 'rgba(0,212,255,.08)' : 'rgba(255,255,255,.02)',
              border: `1px solid ${i < step ? 'rgba(0,255,157,.22)' : i === step ? 'rgba(0,212,255,.28)' : 'rgba(255,255,255,.04)'}`,
              opacity: i > step ? 0.22 : 1,
              transform: i === step ? 'scale(1.015)' : 'scale(1)',
              transition: 'all .35s cubic-bezier(.22,1,.36,1)',
            }}>
              <span style={{ fontSize: 16, minWidth: 22, textAlign: 'center' }}>
                {i < step ? '✔' : i === step && i < steps.length - 1 ? '⟳' : s.icon}
              </span>
              <span style={{ fontSize: 12, flex: 1, color: i < step ? '#00ff9d' : i === step ? '#00d4ff' : '#2d3748' }}>
                {s.label}
              </span>
              {i === step && i < steps.length - 1 && (
                <div style={{ width: 16, height: 16, border: '2px solid rgba(0,212,255,.3)', borderTopColor: '#00d4ff', borderRadius: '50%', animation: 'spin .7s linear infinite' }} />
              )}
              {i < step && <span style={{ color: '#00ff9d', fontSize: 12 }}>✓</span>}
            </div>
          ))}
        </div>

        {/* Result */}
        {done && (
          <div style={{ animation: 'bounce-in .45s cubic-bezier(.22,1,.36,1)' }}>
            {allowed ? (
              <>
                <div style={{ padding: '18px', background: 'rgba(0,255,157,.07)', border: '1px solid rgba(0,255,157,.28)', borderRadius: 12, textAlign: 'center', marginBottom: 16 }}>
                  <div style={{ fontSize: 30, marginBottom: 6 }}>🟢</div>
                  <div className="orb" style={{ color: '#00ff9d', fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Access Granted</div>
                  <div style={{ fontSize: 11, color: '#475569' }}>Sample role permits access. Opening data adds a local audit entry.</div>
                </div>
                <button className="btn-primary" style={{ width: '100%', padding: '13px' }} onClick={onComplete}>
                  View API Data →
                </button>
              </>
            ) : (
              <>
                <div style={{ padding: '18px', background: 'rgba(255,68,68,.07)', border: '1px solid rgba(255,68,68,.28)', borderRadius: 12, textAlign: 'center', marginBottom: 16 }}>
                  <div style={{ fontSize: 30, marginBottom: 6 }}>🔴</div>
                  <div className="orb" style={{ color: '#ff4444', fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Access Denied</div>
                  <div style={{ fontSize: 11, color: '#475569' }}>
                    Role <span style={{ color: '#ff7777' }}>{role}</span> lacks permission for this endpoint
                  </div>
                </div>
                <button className="btn-secondary" style={{ width: '100%', padding: '13px' }} onClick={onClose}>Close</button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
