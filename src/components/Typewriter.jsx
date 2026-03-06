import { useState, useEffect } from 'react';

export default function Typewriter({ text, speed = 50, color = '#94a3b8' }) {
  const [out, setOut] = useState('');

  useEffect(() => {
    setOut('');
    let i = 0;
    const t = setInterval(() => {
      setOut(text.slice(0, ++i));
      if (i >= text.length) clearInterval(t);
    }, speed);
    return () => clearInterval(t);
  }, [text, speed]);

  return (
    <span style={{ color }}>
      {out}
      {out.length < text.length && (
        <span style={{ animation: 'blink .7s step-end infinite' }}>|</span>
      )}
    </span>
  );
}
