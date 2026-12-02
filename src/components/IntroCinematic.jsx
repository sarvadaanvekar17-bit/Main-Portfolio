import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const EASE = [0.22, 1, 0.36, 1];

const PETALS = [0, 1, 2, 3, 4, 5];
const ORBS = [
  { x: -190, y: -120, size: 54, color: '#A9AE91', delay: 0.55 },
  { x: 210, y: -90, size: 38, color: '#626C49', delay: 0.7 },
  { x: -160, y: 130, size: 44, color: '#FFF0A8', delay: 0.85 },
  { x: 185, y: 140, size: 30, color: '#858B68', delay: 1.0 },
];

export function IntroCinematic({ onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem('sarvada-intro-seen', '1');
    } catch {
      // storage unavailable — intro simply shows every load
    }
    const t = setTimeout(() => {
      setExiting(true);
      setTimeout(onComplete, 950);
    }, 4300);
    return () => clearTimeout(t);
  }, [onComplete]);

  const finish = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onComplete, 550);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="cinematic-intro"
          className="intro-overlay"
          initial={{ clipPath: 'circle(150% at 50% 45%)' }}
          animate={{ clipPath: 'circle(150% at 50% 45%)' }}
          exit={{ clipPath: 'circle(0% at 50% 45%)' }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-label="Intro animation"
        >
          {/* Stage */}
          <div className="intro-stage" aria-hidden="true">
            {/* Flower petals — assemble around the sphere */}
            {PETALS.map((i) => (
              <motion.div
                key={i}
                className="intro-petal"
                initial={{
                  x: (i % 2 === 0 ? -1 : 1) * (150 + i * 22),
                  y: (i - 2.5) * 55,
                  rotate: i * 47 + 30,
                  opacity: 0,
                  scale: 0.4,
                }}
                animate={{
                  x: 0,
                  y: -118,
                  rotate: i * 60,
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 1.15,
                  delay: 1.55 + i * 0.07,
                  ease: EASE,
                }}
                style={{ '--petal-angle': `${i * 60}deg` }}
              />
            ))}

            {/* Glossy peach sphere — drops in with a soft bounce */}
            <motion.div
              className="intro-sphere"
              initial={{ y: '-58vh', opacity: 0 }}
              animate={{
                y: ['-58vh', '0vh', '-9vh', '0vh', '0vh'],
                opacity: [0, 1, 1, 1, 1],
              }}
              transition={{
                duration: 1.15,
                times: [0, 0.52, 0.68, 0.82, 1],
                ease: ['easeIn', 'easeOut', 'easeInOut', EASE],
              }}
            />
            <motion.div
              className="intro-sphere-shadow"
              initial={{ scaleX: 0.2, opacity: 0 }}
              animate={{ scaleX: [0.2, 1, 0.82, 1], opacity: [0, 0.35, 0.22, 0.3] }}
              transition={{ duration: 1.15, times: [0, 0.52, 0.68, 1], ease: 'easeOut' }}
            />

            {/* Drifting pastel orbs */}
            {ORBS.map((orb, i) => (
              <motion.div
                key={i}
                className="intro-orb"
                style={{ background: orb.color, width: orb.size, height: orb.size }}
                initial={{ x: orb.x * 1.8, y: orb.y * 1.8, opacity: 0, scale: 0.3 }}
                animate={{
                  x: orb.x,
                  y: [orb.y * 1.8, orb.y - 14, orb.y],
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  x: { duration: 1.1, delay: orb.delay, ease: EASE },
                  y: { duration: 3.4, delay: orb.delay, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' },
                  opacity: { duration: 0.6, delay: orb.delay },
                  scale: { duration: 0.7, delay: orb.delay, ease: EASE },
                }}
              />
            ))}
          </div>

          {/* Kinetic typography */}
          <div className="intro-type">
            <h1 className="intro-title font-heading">
              {'HELLO, I\'M SARVADA'.split(' ').map((word, wi) => (
                <motion.span
                  key={wi}
                  className="intro-word"
                  initial={{ opacity: 0, y: 34, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.7, delay: 2.35 + wi * 0.14, ease: EASE }}
                >
                  {word}
                  {wi < 3 ? '\u00A0' : ''}
                </motion.span>
              ))}
            </h1>
            <motion.p
              className="intro-tagline"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 3.05, ease: EASE }}
            >
              A little creativity. <span className="text-gradient">A lot of code.</span>
            </motion.p>
          </div>

          <button type="button" onClick={finish} className="intro-skip mono-tag">
            Skip intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
