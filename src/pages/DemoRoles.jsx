import { ROLES } from '../utils/constants';

export default function DemoRoles({ onStart, onBack }) {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 20, position: 'relative', zIndex: 2 }}>
      <section className="glass-strong" style={{ width: '100%', maxWidth: 480, padding: 28 }} aria-labelledby="demo-title">
        <h1 id="demo-title" className="orb">Choose a sample role</h1>
        <p style={{ margin: '12px 0 24px', color: '#94a3b8' }}>
          Explore fictional city data. No account, email, or password is needed.
        </p>
        <div style={{ display: 'grid', gap: 10 }}>
          {ROLES.map(role => (
            <button className="btn-secondary" type="button" key={role} onClick={() => onStart(role)}>
              Explore as {role}
            </button>
          ))}
          <button className="btn-secondary" type="button" onClick={onBack}>Back to overview</button>
        </div>
      </section>
    </main>
  );
}
