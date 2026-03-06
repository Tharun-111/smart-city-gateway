import { useRef } from 'react';

// ─── Animated Particles ───────────────────────────────────────────────────────
export function Particles() {
  const pts = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      dur: Math.random() * 14 + 9,
      delay: Math.random() * 14,
      color: ['#00d4ff', '#00ff9d', '#0066ff', '#a78bfa', '#ffd700'][i % 5],
    }))
  ).current;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
      {pts.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute', bottom: '-4px', left: `${p.left}%`,
            width: p.size, height: p.size, borderRadius: '50%',
            background: p.color, boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            animation: `particle-float ${p.dur}s ${p.delay}s linear infinite`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

// ─── Matrix Rain ──────────────────────────────────────────────────────────────
export function MatrixRain() {
  const cols = useRef(
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: (i / 14) * 100 + (Math.random() - 0.5) * 4,
      chars: Array.from({ length: 8 }, () => '01アイ01セキ01カ'[Math.floor(Math.random() * 12)]).join(' '),
      dur: Math.random() * 7 + 5,
      delay: Math.random() * 10,
    }))
  ).current;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
      {cols.map((c) => (
        <div
          key={c.id}
          style={{
            position: 'absolute', top: '-30px', left: `${c.left}%`,
            color: 'rgba(0,255,157,.1)', fontSize: 10, fontFamily: 'monospace',
            animation: `matrix-rain ${c.dur}s ${c.delay}s linear infinite`,
            userSelect: 'none', whiteSpace: 'nowrap', letterSpacing: 2,
          }}
        >
          {c.chars}
        </div>
      ))}
    </div>
  );
}

// ─── Main Cyber Background ────────────────────────────────────────────────────
export default function CyberBackground() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
      {/* Base radial gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 70% at 50% -10%, #071d3b 0%, #020817 65%)' }} />

      {/* Animated grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,212,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,.025) 1px,transparent 1px)',
        backgroundSize: '50px 50px', animation: 'grid-move 12s linear infinite',
      }} />

      {/* Floating orbs */}
      {[
        { t: '6%',  l: '2%',  s: 280, c: 'rgba(0,212,255,.07)', a: 8  },
        { t: '55%', r: '4%',  s: 220, c: 'rgba(0,255,157,.06)', a: 11 },
        { t: '35%', l: '42%', s: 160, c: 'rgba(102,0,255,.06)', a: 14 },
      ].map((o, i) => (
        <div key={i} style={{
          position: 'absolute', top: o.t, left: o.l, right: o.r,
          width: o.s, height: o.s,
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          background: `radial-gradient(circle,${o.c} 0%,transparent 70%)`,
          animation: `float ${o.a}s ease-in-out infinite ${i * 1.5}s`,
        }} />
      ))}

      {/* Rotating rings */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 700, height: 700, transform: 'translate(-50%,-50%)', borderRadius: '50%', border: '1px solid rgba(0,212,255,.04)', animation: 'ring-rotate 35s linear infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 460, height: 460, transform: 'translate(-50%,-50%)', borderRadius: '50%', border: '1px dashed rgba(0,255,157,.03)', animation: 'ring-rotate-rev 22s linear infinite', pointerEvents: 'none' }} />
    </div>
  );
}
