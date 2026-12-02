import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const BOOT_STEPS = [
  'Initializing CSS3 Design Tokens...',
  'Calibrating Three.js Neural Core...',
  'Warming up Interactive AI Lab...',
  'Entering Sarvada’s Creative Playground ✨',
];

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setStepIdx(BOOT_STEPS.length - 1);
      const t = setTimeout(() => {
        setExiting(true);
        setTimeout(onComplete, 250);
      }, 300);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1350;
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      const nextStep = Math.min(
        BOOT_STEPS.length - 1,
        Math.floor((pct / 100) * BOOT_STEPS.length)
      );
      setStepIdx(nextStep);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 480);
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onComplete, 320);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="loader-overlay"
          role="status"
          aria-live="polite"
          aria-label="Loading Sarvada's Creative Playground"
        >
          <div className="loader-ambient-glow" aria-hidden="true" />

          <div className="loader-card">
            {/* Orbital Animated Monogram */}
            <div className="loader-emblem-wrap">
              <div className="loader-orbit loader-orbit--outer" />
              <div className="loader-orbit loader-orbit--inner" />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="loader-monogram"
              >
                <Sparkles size={22} />
              </motion.div>
            </div>

            {/* Kinetic Typography */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="loader-brand font-heading"
            >
              <span>sarvada</span>
              <span style={{ color: 'var(--secondary)' }}>.</span>
              <span className="text-gradient">playground</span>
            </motion.div>

            {/* Boot Status Text */}
            <div className="loader-status mono-tag">{BOOT_STEPS[stepIdx]}</div>

            {/* Creative Progress Track */}
            <div className="loader-track">
              <div
                className="loader-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="loader-footer">
              <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                {progress}%
              </span>
              <button
                type="button"
                onClick={handleSkip}
                className="loader-skip mono-tag"
              >
                Skip Intro →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
