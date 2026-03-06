import { useState } from 'react';
import { LS, fakeJWT } from '../utils/storage';

function Field({ label, type = 'text', placeholder, value, onChange, onKeyDown }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 10, color: focused ? '#00d4ff' : '#475569', letterSpacing: 2, textTransform: 'uppercase', display: 'block', marginBottom: 6, transition: 'color .2s' }}>
        {label}
      </label>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={onChange} onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
      />
    </div>
  );
}

export default function LoginPage({ onNavigate, onLogin }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = () => {
    if (!email || !pass) return setError('Please enter credentials.');
    setLoading(true); setError('');
    setTimeout(() => {
      const users = LS.get('sc_users') || [];
      const user = users.find((u) => u.email === email && u.password === pass);
      if (!user) { setError('Invalid credentials. Access denied.'); setLoading(false); return; }
      LS.set('sc_token', fakeJWT(user));
      LS.set('sc_user', user);
      onLogin(user);
      onNavigate('dashboard');
    }, 1300);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 16px', position: 'relative', zIndex: 2 }}>
      <div className="glass-strong fade-up" style={{ width: '100%', maxWidth: 440, padding: '40px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 38, marginBottom: 14, display: 'inline-block', animation: 'float2 4s ease-in-out infinite' }}>🔑</div>
          <h2 className="orb" style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Secure Login</h2>
          <p style={{ fontSize: 11, color: '#475569', letterSpacing: 1 }}>Zero-Trust Authentication · Identity Verification</p>
          <div style={{ marginTop: 14, height: 1, background: 'linear-gradient(to right,transparent,rgba(0,212,255,.3),transparent)' }} />
        </div>

        <Field label="Email" type="email" placeholder="operator@smartcity.gov" value={email} onChange={(e) => setEmail(e.target.value)} />
        <div style={{ marginBottom: 24 }}>
          <Field label="Password" type="password" placeholder="••••••••" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handle()} />
        </div>

        {error && (
          <div style={{ color: '#ff4444', fontSize: 12, marginBottom: 16, padding: '10px 14px', background: 'rgba(255,68,68,.08)', borderRadius: 8, border: '1px solid rgba(255,68,68,.2)', animation: 'shake .4s ease' }}>
            ⚠ {error}
          </div>
        )}

        <button className="btn-primary" style={{ width: '100%', padding: '13px', marginBottom: 16 }} onClick={handle} disabled={loading}>
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,.25)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin .7s linear infinite' }} />
              Authenticating…
            </span>
          ) : '🔐  Authenticate'}
        </button>

        <p style={{ textAlign: 'center', fontSize: 12, color: '#334155', marginBottom: 20 }}>
          New user?{' '}
          <span style={{ color: '#00d4ff', cursor: 'pointer', borderBottom: '1px solid rgba(0,212,255,.3)' }} onClick={() => onNavigate('signup')}>
            Register →
          </span>
        </p>

        <div style={{ padding: '12px 14px', background: 'rgba(0,212,255,.04)', borderRadius: 10, border: '1px solid rgba(0,212,255,.1)', fontSize: 11, color: '#334155', lineHeight: 1.7 }}>
          💡 <span style={{ color: '#475569' }}>Demo:</span> Sign up with any role, then log in to explore role-based access
        </div>
      </div>
    </div>
  );
}
