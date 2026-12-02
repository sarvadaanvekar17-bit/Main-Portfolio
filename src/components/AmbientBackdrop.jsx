import { useEffect, useState } from 'react';

export function AmbientBackdrop({ fxEnabled }) {
  const [cursor, setCursor] = useState({ x: 50, y: 25 });

  useEffect(() => {
    if (!fxEnabled) return;
    let rafId = 0;
    const handleMove = (e) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setCursor({
          x: (e.clientX / window.innerWidth) * 100,
          y: (e.clientY / window.innerHeight) * 100,
        });
      });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [fxEnabled]);

  return (
    <div className="backdrop-root">
      <div className="backdrop-grid" />
      <div className="nebula nebula-purple" style={{ opacity: fxEnabled ? 0.95 : 0.45 }} />
      <div className="nebula nebula-pink" style={{ opacity: fxEnabled ? 0.9 : 0.4 }} />
      <div className="nebula nebula-lavender" />

      {fxEnabled && (
        <div
          className="cursor-spotlight"
          style={{
            background: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(133, 139, 104, 0.11), rgba(217, 203, 179, 0.04) 40%, transparent 70%)`,
          }}
        />
      )}
    </div>
  );
}
