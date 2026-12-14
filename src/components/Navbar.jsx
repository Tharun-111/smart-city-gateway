import { ROLE_COLORS } from '../utils/constants';

export default function Navbar({ user, onLogout }) {
  const rc = ROLE_COLORS[user.role] || '#00d4ff';

  return (
    <nav style={{
      background: 'rgba(2,8,23,.93)', backdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(0,212,255,.12)',
      padding: '0 20px', height: 60,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 200,
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 }}>
        <span style={{ fontSize: 20, flexShrink: 0, animation: 'glow-pulse 3s ease-in-out infinite' }}>🛡</span>
        <span className="orb nav-full-title" style={{ fontSize: 'clamp(9px,1.3vw,13px)', fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          Smart City Zero-Trust Secure API Gateway
        </span>
        <span className="orb nav-short-title" style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>
          SC Gateway
        </span>
        <div className="nav-op-badge" style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 8, flexShrink: 0 }}>
          <div style={{ width: 1, height: 18, background: 'rgba(0,212,255,.2)' }} />
          <span className="sdot sdot-green" style={{ marginRight: 4 }} />
          <span style={{ fontSize: 10, color: '#334155', whiteSpace: 'nowrap' }}>Operational</span>
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <div style={{ textAlign: 'right' }} className="nav-user-name">
          <div style={{ fontSize: 12, color: '#e2e8f0' }}>{user.name}</div>
          <div style={{ fontSize: 9, color: rc, letterSpacing: 1.5, textTransform: 'uppercase' }}>{user.role}</div>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: `linear-gradient(135deg,${rc}28,${rc}0a)`,
          border: `1.5px solid ${rc}45`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, fontWeight: 700, color: rc, flexShrink: 0,
        }}>
          {user.name[0].toUpperCase()}
        </div>
        <button className="btn-secondary" style={{ fontSize: 10, padding: '7px 14px', flexShrink: 0 }} onClick={onLogout}>
          Exit demo
        </button>
      </div>
    </nav>
  );
}
