import { useEffect, useRef, useState } from 'react';

export function CustomCursor({ fxEnabled }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState('default'); // 'default' | 'interactive' | 'card' | 'grab'
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !fxEnabled) {
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updateDevice = () => setEnabled(finePointer.matches);
    updateDevice();

    const onTouch = () => setEnabled(false);
    finePointer.addEventListener?.('change', updateDevice);
    window.addEventListener('touchstart', onTouch, { passive: true, once: true });

    return () => {
      finePointer.removeEventListener?.('change', updateDevice);
      window.removeEventListener('touchstart', onTouch);
    };
  }, [fxEnabled]);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let rafId = 0;

    const resolveVariant = (el) => {
      if (!el || !(el instanceof Element)) return 'default';
      if (el.closest('[data-cursor="grab"]')) return 'grab';
      if (el.closest('[data-cursor="card"]')) return 'card';
      if (el.closest('a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]')) {
        return 'interactive';
      }
      return 'default';
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      setVariant(resolveVariant(e.target));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`custom-cursor-layer ${visible ? 'is-visible' : ''}`}
    >
      <div
        ref={outerRef}
        className={`custom-cursor-outer custom-cursor-outer--${variant} ${pressed ? 'is-pressed' : ''}`}
      >
        {variant === 'card' && <span className="custom-cursor-label">Inspect</span>}
        {variant === 'grab' && <span className="custom-cursor-label">Play</span>}
      </div>
      <div
        ref={innerRef}
        className={`custom-cursor-dot custom-cursor-dot--${variant} ${pressed ? 'is-pressed' : ''}`}
      />
    </div>
  );
}
