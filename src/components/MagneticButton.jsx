import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export function MagneticButton({
  children,
  className = '',
  style,
  href,
  onClick,
  strength = 0.28,
  type = 'button',
  ...rest
}) {
  const ref = useRef(null);
  const [canHover, setCanHover] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
    setCanHover(fine.matches);
    const handler = (e) => setCanHover(e.matches);
    fine.addEventListener?.('change', handler);
    return () => fine.removeEventListener?.('change', handler);
  }, []);

  const handleMouseMove = (e) => {
    if (!canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const MotionTag = href ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      href={href}
      type={href ? undefined : type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      style={{ ...style, x, y }}
      className={`magnetic-btn ${className}`}
      data-cursor="pointer"
      {...rest}
    >
      <span className="magnetic-sheen" aria-hidden="true" />
      <span className="magnetic-content">{children}</span>
    </MotionTag>
  );
}
