import { useEffect, useRef } from 'react';

export function FloatingShapes({ fxEnabled }) {
  const layerRef = useRef(null);

  useEffect(() => {
    if (!fxEnabled || typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!fine.matches) return;

    let rafId = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      if (layerRef.current) {
        const items = layerRef.current.querySelectorAll('[data-depth]');
        items.forEach((el) => {
          const depth = parseFloat(el.getAttribute('data-depth') || '14');
          el.style.transform = `translate3d(${(current.x * depth).toFixed(2)}px, ${(current.y * depth).toFixed(2)}px, 0)`;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, [fxEnabled]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={`floating-shapes-layer ${fxEnabled ? '' : 'is-calm'}`}
    >
      {/* Slowly rotating 3D gradient sphere (top-right) */}
      <div className="float-anchor float-anchor--sphere-1" data-depth="22">
        <div className="shape-3d-sphere shape-3d-sphere--lg" />
      </div>

      {/* Glass torus ring (mid-left) */}
      <div className="float-anchor float-anchor--torus" data-depth="-18">
        <div className="shape-3d-torus" />
      </div>

      {/* Rotating faceted prism (mid-right) */}
      <div className="float-anchor float-anchor--prism" data-depth="26">
        <div className="shape-3d-prism" />
      </div>

      {/* Soft pink 3D orb (lower-left) */}
      <div className="float-anchor float-anchor--sphere-2" data-depth="-24">
        <div className="shape-3d-sphere shape-3d-sphere--sm" />
      </div>

      {/* Floating translucent capsule (upper-left) */}
      <div className="float-anchor float-anchor--capsule" data-depth="15">
        <div className="shape-3d-capsule" />
      </div>
    </div>
  );
}
