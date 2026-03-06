import { useState } from 'react';
import { LS } from '../utils/storage';
import { ROLES } from '../utils/constants';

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

export default function SignupPage({ onNavigate }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Analyst' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const handle = () => {
    if (!form.name || !form.email || !form.password) return setError('All fields required.');
    const users = LS.get('sc_users') || [];
    if (users.find((u) => u.email === form.email)) return setError('Email already registered.');
    users.push(form);
    LS.set('sc_users', users);
    setSuccess(true);
    setTimeout(() => onNavigate('login'), 1600);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 16px', position: 'relative', zIndex: 2 }}>
      <div className="glass-strong fade-up" style={{ width: '100%', maxWidth: 440, padding: '40px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 38, marginBottom: 14, display: 'inline-block', animation: 'float2 4s ease-in-out infinite' }}>🔐</div>
          <h2 className="orb" style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Create Account</h2>
          <p style={{ fontSize: 11, color: '#475569', letterSpacing: 1 }}>Register for Zero-Trust Secure Access</p>
          <div style={{ marginTop: 14, height: 1, background: 'linear-gradient(to right,transparent,rgba(0,212,255,.3),transparent)' }} />
        </div>

        {success ? (
          <div style={{ textAlign: 'center', padding: '24px 0', animation: 'bounce-in .5s ease' }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>✅</div>
            <div className="orb" style={{ color: '#00ff9d', fontSize: 14, marginBottom: 6 }}>Account Created!</div>
            <div style={{ color: '#475569', fontSize: 11 }}>Redirecting to login…</div>
          </div>
        ) : (
          <>
            <Field label="Full Name" placeholder="John Doe" value={form.name} onChange={set('name')} />
            <Field label="Email" type="email" placeholder="officer@smartcity.gov" value={form.email} onChange={set('email')} />
            <Field label="Password" type="password" placeholder="••••••••" value={form.password} onChange={set('password')} />
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 10, color: '#475569', letterSpacing: 2, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Role</label>
              <select value={form.role} onChange={set('role')}>
                {ROLES.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            {error && (
              <div style={{ color: '#ff4444', fontSize: 12, marginBottom: 16, padding: '10px 14px', background: 'rgba(255,68,68,.08)', borderRadius: 8, border: '1px solid rgba(255,68,68,.2)', animation: 'shake .4s ease' }}>
                ⚠ {error}
              </div>
            )}
            <button className="btn-primary" style={{ width: '100%', padding: '13px', marginBottom: 16 }} onClick={handle}>
              Create Secure Account
            </button>
            <p style={{ textAlign: 'center', fontSize: 12, color: '#334155' }}>
              Already have access?{' '}
              <span style={{ color: '#00d4ff', cursor: 'pointer', borderBottom: '1px solid rgba(0,212,255,.3)' }} onClick={() => onNavigate('login')}>
                Login →
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
