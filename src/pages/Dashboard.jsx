import { useState } from 'react';
import Navbar from '../components/Navbar';
import SecurityBanner from '../components/SecurityBanner';
import ZeroTrustModal from '../components/ZeroTrustModal';
import ApiDataModal from '../components/ApiDataModal';
import AuditLogsPanel from '../components/AuditLogsPanel';
import { addLog } from '../utils/storage';
import { ROLE_APIS, READ_ONLY_ROLES, API_DATA, ROLE_COLORS } from '../utils/constants';

function ApiCard({ api, allowed, readOnly, onClick }) {
  const info = api === 'Audit Logs'
    ? { icon: '📋', color: '#a78bfa', glow: 'rgba(167,139,250,.25)' }
    : API_DATA[api];
  const [hov, setHov] = useState(false);

  return (
    <div
      className="api-card"
      style={{
        '--cc': info.color,
        border: `1px solid ${hov && allowed ? info.color + '50' : allowed ? info.color + '20' : 'rgba(255,255,255,.05)'}`,
        opacity: allowed ? 1 : 0.28,
        cursor: 'default',
        padding: '22px',
        boxShadow: hov && allowed ? `0 22px 60px rgba(0,0,0,.5),0 0 36px ${info.glow || 'rgba(0,212,255,.1)'}` : 'none',
        transition: 'all .35s cubic-bezier(.22,1,.36,1)',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div style={{ fontSize: 34, filter: allowed ? `drop-shadow(0 0 8px ${info.color}55)` : 'none', transform: hov ? 'scale(1.12) rotate(-3deg)' : 'scale(1)', transition: 'transform .35s' }}>
          {info.icon}
        </div>
        <span style={{ fontSize: 9, padding: '4px 10px', background: allowed ? `${info.color}18` : 'rgba(255,68,68,.08)', border: `1px solid ${allowed ? info.color + '32' : 'rgba(255,68,68,.2)'}`, borderRadius: 20, color: allowed ? (readOnly && api !== 'Audit Logs' ? '#ffd700' : info.color) : '#ff4444', letterSpacing: 1 }}>
          {allowed ? (readOnly && api !== 'Audit Logs' ? 'READ' : 'ACTIVE') : 'LOCKED'}
        </span>
      </div>

      <div className="orb" style={{ fontSize: 14, fontWeight: 700, color: allowed ? '#fff' : '#334155', marginBottom: 7 }}>{api}</div>

      <div style={{ fontSize: 11, color: '#334155', lineHeight: 1.65, marginBottom: 14 }}>
        {api === 'Traffic API' && 'Sample urban traffic conditions and incident counts'}
        {api === 'Water API' && 'Sample water consumption and distribution readings'}
        {api === 'Power API' && 'Power grid status & outage restoration tracking'}
        {api === 'Audit Logs' && 'Review local demo audit entries'}
      </div>

      {allowed ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, color: info.color }}>
          <span className="sdot" style={{ width: 6, height: 6, background: info.color, boxShadow: `0 0 ${hov ? 12 : 5}px ${info.color}`, transition: 'box-shadow .3s', marginRight: 0 }} />
          {api === 'Audit Logs' ? <a href="#demo-audit">Go to demo audit log</a> : (
            <button type="button" className="btn-secondary" onClick={() => onClick(api)}>
              Open {api} sample
            </button>
          )}
        </div>
      ) : (
        <div style={{ fontSize: 11, color: '#1e293b' }}>🔒 Insufficient permissions</div>
      )}
    </div>
  );
}

export default function Dashboard({ user, onLogout }) {
  const [ztApi, setZtApi]       = useState(null);
  const [showData, setShowData] = useState(null);
  const allowedApis = ROLE_APIS[user.role] || [];
  const readOnly    = READ_ONLY_ROLES.includes(user.role);
  const allApis     = ['Traffic API', 'Water API', 'Power API', 'Audit Logs'];

  const onZtComplete = () => {
    addLog(user, ztApi, 'Allowed');
    const api = ztApi;
    setZtApi(null);
    setShowData(api);
  };

  const onZtClose = () => {
    addLog(user, ztApi, 'Denied');
    setZtApi(null);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', zIndex: 2 }}>
      <Navbar user={user} onLogout={onLogout} />

      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '26px 18px' }}>
        <SecurityBanner />

        {/* Welcome */}
        <div className="fade-up-d1" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <h2 className="orb" style={{ fontSize: 'clamp(16px,3vw,24px)', fontWeight: 800, color: '#fff' }}>
              Welcome, {user.name}
            </h2>
            <span style={{ padding: '5px 14px', background: `${ROLE_COLORS[user.role] || '#00d4ff'}15`, border: `1px solid ${ROLE_COLORS[user.role] || '#00d4ff'}35`, borderRadius: 20, fontSize: 10, color: ROLE_COLORS[user.role] || '#00d4ff', fontWeight: 600, letterSpacing: 1 }}>
              {user.role}
            </span>
          </div>
          <p style={{ fontSize: 12, color: '#475569', marginTop: 6 }}>
            Sample session · {allowedApis.length} permitted demo view{allowedApis.length !== 1 ? 's' : ''} · Fictional data
          </p>
        </div>

        {/* API Cards Grid */}
        <div className="fade-up-d2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 16, marginBottom: 24 }}>
          {allApis.map((api, i) => (
            <div key={api} style={{ animation: `fadeUp .5s ${.18 + i * .09}s both` }}>
              <ApiCard api={api} allowed={allowedApis.includes(api)} readOnly={readOnly} onClick={setZtApi} />
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="fade-up-d3 dash-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 14, marginBottom: 24 }}>
          {[
            { l: 'Requests Today', v: '2,847', c: '#00d4ff', i: '📊' },
            { l: 'Blocked',        v: '142',   c: '#ff6b6b', i: '🚫' },
            { l: 'Allowed',        v: '2,705', c: '#00ff9d', i: '✅' },
            { l: 'Avg Latency',    v: '14ms',  c: '#ffd700', i: '⚡' },
          ].map((s, idx) => (
            <div
              key={s.l}
              className="glass"
              style={{ padding: '16px 14px', textAlign: 'center', transition: 'transform .3s', cursor: 'default', animation: `counter-up .5s ${.3 + idx * .08}s both` }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <div style={{ fontSize: 20, marginBottom: 6 }}>{s.i}</div>
              <div className="orb" style={{ fontSize: 'clamp(15px,2.5vw,22px)', fontWeight: 800, color: s.c }}>{s.v}</div>
              <div style={{ fontSize: 9, color: '#334155', marginTop: 4, letterSpacing: 1 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Audit Logs */}
        {allowedApis.includes('Audit Logs') && <section id="demo-audit" aria-label="Demo audit log"><AuditLogsPanel /></section>}
      </div>

      {/* Modals */}
      {ztApi && (
        <ZeroTrustModal
          api={ztApi}
          role={user.role}
          allowed={allowedApis.includes(ztApi)}
          onComplete={onZtComplete}
          onClose={onZtClose}
        />
      )}
      {showData && (
        <ApiDataModal api={showData} role={user.role} onClose={() => setShowData(null)} />
      )}
    </div>
  );
}
