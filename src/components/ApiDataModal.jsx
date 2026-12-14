import { useState, useEffect } from 'react';
import { API_DATA, READ_ONLY_ROLES } from '../utils/constants';

export default function ApiDataModal({ api, role, onClose }) {
  const info = API_DATA[api];
  const readOnly = READ_ONLY_ROLES.includes(role);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((p) => p + 1), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="modal-wrap"
      style={{ position: 'fixed', inset: 0, background: 'rgba(2,8,23,.92)', backdropFilter: 'blur(14px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 16px', animation: 'fadeIn .25s ease' }}
    >
      <div className="glass-strong fade-up modal-box" style={{ width: '100%', maxWidth: 580, padding: '36px 32px', maxHeight: '90vh', overflowY: 'auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 38, animation: 'float2 4s ease-in-out infinite' }}>{info.icon}</div>
            <div>
              <div className="orb" style={{ fontSize: 16, color: info.color, fontWeight: 700 }}>{api}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4, flexWrap: 'wrap' }}>
                <span className="sdot sdot-green" style={{ marginRight: 4 }} />
                <span style={{ fontSize: 10, color: '#475569' }}>Sample</span>
                <span style={{ fontSize: 10, color: '#334155' }}>· {12 + tick % 6}ms</span>
                {readOnly && (
                  <span style={{ fontSize: 9, padding: '2px 8px', background: 'rgba(255,215,0,.1)', border: '1px solid rgba(255,215,0,.25)', borderRadius: 10, color: '#ffd700', letterSpacing: 1 }}>
                    READ ONLY
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.1)', color: '#64748b', fontSize: 16, cursor: 'pointer', width: 34, height: 34, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s', flexShrink: 0 }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.3)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.1)'; }}
          >✕</button>
        </div>

        {/* JSON Response block */}
        <div style={{ background: 'rgba(0,0,0,.55)', borderRadius: 12, padding: '20px', fontFamily: "'JetBrains Mono',monospace", fontSize: 'clamp(11px,2vw,13px)', border: `1px solid ${info.color}20`, marginBottom: 20, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 10, right: 12, fontSize: 9, color: '#2d3748', letterSpacing: 2 }}>JSON · SAMPLE</div>
          <div style={{ color: '#334155', marginBottom: 12, fontSize: 9, letterSpacing: 2 }}>// {new Date().toLocaleTimeString()} · {api}</div>
          <div style={{ color: '#475569' }}>{'{'}</div>
          {Object.entries(info.data).map(([k, v], i) => (
            <div key={k} style={{ display: 'flex', gap: 8, padding: '5px 0 5px 16px', borderBottom: '1px solid rgba(255,255,255,.03)', animation: `data-in .4s ${i * .07}s both` }}>
              <span style={{ color: '#7dd3fc' }}>"{k}"</span>
              <span style={{ color: '#475569' }}>:</span>
              <span style={{ color: info.color, fontWeight: 500 }}>{typeof v === 'string' ? `"${v}"` : v}</span>
            </div>
          ))}
          <div style={{ color: '#475569', marginTop: 4 }}>{'}'}</div>
          {/* Shimmer sweep */}
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg,transparent,${info.color}05,transparent)`, animation: 'slide-shimmer 3s ease-in-out infinite', pointerEvents: 'none' }} />
        </div>

        {/* Status pills */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 10, marginBottom: 20 }}>
          {[
            ['Mock Endpoint', '#00ff9d', 'sdot-green'],
            ['Fictional Data', '#a78bfa', null],
            ['Simulated Rate Check', '#ffd700', null],
            [`Sample Latency: ${12 + tick % 6}ms`, '#00d4ff', 'sdot-blue'],
          ].map(([l, c, d]) => (
            <div key={l} style={{ padding: '10px 12px', background: `${c}0a`, borderRadius: 9, border: `1px solid ${c}1a`, fontSize: 11, display: 'flex', alignItems: 'center', gap: 7 }}>
              {d && <span className={`sdot ${d}`} style={{ marginRight: 0 }} />}
              {!d && <span style={{ width: 6, height: 6, borderRadius: '50%', background: c, flexShrink: 0 }} />}
              <span style={{ color: c }}>{l}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {!readOnly && (
            <button className="btn-primary" style={{ flex: 1, padding: '11px' }} onClick={() => setTick((p) => p + 1)}>
              ↺ Refresh sample
            </button>
          )}
          <button className="btn-secondary" style={{ flex: 1, padding: '11px' }} onClick={onClose}>
            {readOnly ? 'Close (Read-Only)' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
