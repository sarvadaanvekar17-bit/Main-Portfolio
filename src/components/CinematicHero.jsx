import { lazy, Suspense, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const ThreeNeuralOrb = lazy(() =>
  import('../components/ThreeNeuralOrb').then((m) => ({ default: m.ThreeNeuralOrb }))
);

const EASE = [0.22, 1, 0.36, 1];

const line = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } },
};
const word = {
  hidden: { opacity: 0, y: '0.55em', filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

export function CinematicHero({ fxEnabled, soundEnabled, onOpenResume }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="cine-hero">
      <motion.div className="cine-hero-bg" style={{ y: yBg, opacity }} aria-hidden="true">
        <Suspense fallback={null}>
          <ThreeNeuralOrb fxEnabled={fxEnabled} soundEnabled={soundEnabled} />
        </Suspense>
      </motion.div>

      <motion.div className="cine-hero-inner" style={{ opacity }}>
        <motion.span
          className="mono-tag cine-hero-kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        >
          {PROFILE.title} — {PROFILE.location}
        </motion.span>

        <motion.h1 className="cine-hero-title font-heading" variants={line} initial="hidden" animate="show">
          {'SARVADA ANVEKAR'.split(' ').map((w, i) => (
            <motion.span key={i} variants={word} className="cine-hero-word">
              {w}
              {i === 0 ? <br /> : null}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="cine-hero-tag"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.5, ease: EASE }}
        >
          A little creativity. <span className="text-gradient">A lot of code.</span>
        </motion.p>

        <motion.p
          className="cine-hero-desc"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.7, ease: EASE }}
        >
          {PROFILE.aboutIntro}
        </motion.p>

        <motion.div
          className="cine-hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.9, ease: EASE }}
        >
          <a href="#projects" className="btn-primary">
            Explore Projects <ArrowUpRight size={15} />
          </a>
          <button type="button" onClick={onOpenResume} className="btn-secondary">
            Resume <ArrowDown size={15} />
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className="cine-hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="mono-tag">Scroll to explore</span>
        <span className="cine-hero-scroll-line" />
      </motion.div>
    </section>
  );
}
