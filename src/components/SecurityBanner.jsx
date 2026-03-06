export default function SecurityBanner() {
  const items = [
    'Security Layer Active',
    'Role-Based Access Enforced',
    'API Protection Enabled',
    'Monitoring & Audit Logs Active',
  ];

  return (
    <div className="glass fade-up" style={{
      padding: '18px 22px', marginBottom: 22,
      borderColor: 'rgba(0,255,157,.22)', background: 'rgba(0,255,157,.03)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 14 }}>🔒</span>
          <span className="orb" style={{ fontSize: 10, color: '#00ff9d', fontWeight: 700, letterSpacing: 2 }}>
            SYSTEM SECURITY STATUS
          </span>
        </div>
        <div style={{ fontSize: 10, color: '#00ff9d', padding: '3px 12px', background: 'rgba(0,255,157,.08)', borderRadius: 20, border: '1px solid rgba(0,255,157,.2)' }}>
          ALL CLEAR
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '8px 20px' }}>
        {items.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, animation: `data-in .4s ${i * .08}s both` }}>
            <span className="sdot sdot-green" style={{ marginRight: 0 }} />
            <span style={{ marginLeft: 6, color: '#94a3b8' }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
