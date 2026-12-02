import { useEffect, useRef, useState } from 'react';

export function TiltCard({
  children,
  className = '',
  style,
  onClick,
  maxTilt = 8,
  fxEnabled = true,
}) {
  const cardRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !fxEnabled) {
      setCanTilt(false);
      return;
    }
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
    setCanTilt(fine.matches);
    const handler = (e) => setCanTilt(e.matches);
    fine.addEventListener?.('change', handler);
    return () => fine.removeEventListener?.('change', handler);
  }, [fxEnabled]);

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    cardRef.current.style.setProperty('--tilt-rx', `${rotateX.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--tilt-ry', `${rotateY.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--tilt-rx', '0deg');
    cardRef.current.style.setProperty('--tilt-ry', '0deg');
  };

  return (
    <div className="tilt-perspective">
      <article
        ref={cardRef}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        data-cursor="card"
        className={`tilt-card ${className}`}
      >
        <div className="tilt-glare" aria-hidden="true" />
        {children}
      </article>
    </div>
  );
}
