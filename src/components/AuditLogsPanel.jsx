import { LS } from '../utils/storage';
import { ROLE_COLORS } from '../utils/constants';

export default function AuditLogsPanel() {
  const saved = LS.get('sc_demo_logs_v2');
  const logs = Array.isArray(saved) ? saved : [];

  return (
    <div className="glass fade-up" style={{ padding: '24px', marginTop: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div className="orb" style={{ fontSize: 14, color: '#fff', fontWeight: 600 }}>📋 Audit Logs</div>
          <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>{logs.length} entries · All API access events</div>
        </div>
        <div style={{ fontSize: 10, padding: '5px 14px', background: 'rgba(0,255,157,.07)', border: '1px solid rgba(0,255,157,.2)', borderRadius: 20, color: '#00ff9d', display: 'flex', alignItems: 'center', gap: 7 }}>
          <span className="sdot sdot-green" style={{ marginRight: 0 }} />&nbsp;Local Demo Log
        </div>
      </div>

      {logs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '44px 20px', color: '#334155', fontSize: 13 }}>
          <div style={{ fontSize: 34, marginBottom: 10 }}>📂</div>
          No audit entries yet — interact with APIs to generate logs
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(11px,1.5vw,12px)', minWidth: 480 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,.07)' }}>
                {['User', 'Role', 'API Accessed', 'Timestamp', 'Result'].map((h) => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 12px', color: '#2d3748', fontSize: 9, letterSpacing: 2, textTransform: 'uppercase' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {logs.map((log, i) => (
                <tr
                  key={i}
                  style={{ borderBottom: '1px solid rgba(255,255,255,.04)', transition: 'background .2s', animation: `data-in .3s ${Math.min(i * .04, .5)}s both` }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,212,255,.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '11px 12px', color: '#e2e8f0' }}>{log.user}</td>
                  <td style={{ padding: '11px 12px' }}>
                    <span style={{ padding: '3px 8px', background: `${ROLE_COLORS[log.role] || '#00d4ff'}15`, border: `1px solid ${ROLE_COLORS[log.role] || '#00d4ff'}30`, borderRadius: 6, color: ROLE_COLORS[log.role] || '#00d4ff', fontSize: 10 }}>
                      {log.role}
                    </span>
                  </td>
                  <td style={{ padding: '11px 12px', color: '#94a3b8' }}>{log.api}</td>
                  <td style={{ padding: '11px 12px', color: '#334155', fontSize: 10 }}>{log.timestamp}</td>
                  <td style={{ padding: '11px 12px' }}>
                    <span style={{
                      padding: '3px 10px', borderRadius: 6, fontSize: 10, fontWeight: 600,
                      background: log.result === 'Allowed' ? 'rgba(0,255,157,.1)' : 'rgba(255,68,68,.1)',
                      color: log.result === 'Allowed' ? '#00ff9d' : '#ff4444',
                      border: `1px solid ${log.result === 'Allowed' ? 'rgba(0,255,157,.25)' : 'rgba(255,68,68,.25)'}`,
                    }}>
                      {log.result === 'Allowed' ? '✓ Allowed' : '✕ Denied'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
