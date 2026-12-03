import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export function CinematicOutro() {
  return (
    <section className="cine-outro" aria-label="Let's connect">
      <motion.span
        className="mono-tag cine-outro-kicker"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        05 / Contact
      </motion.span>

      <motion.h2
        className="cine-outro-title font-heading"
        initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE }}
      >
        Let&apos;s make something<br /><em>unexpected.</em>
      </motion.h2>

      <motion.div
        className="cine-outro-links"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
      >
        <a href={`mailto:${PROFILE.email}`} className="cine-outro-link">
          {PROFILE.email} <ArrowUpRight size={16} />
        </a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="cine-outro-link">
          GitHub <ArrowUpRight size={16} />
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="cine-outro-link">
          LinkedIn <ArrowUpRight size={16} />
        </a>
      </motion.div>

      <motion.span
        className="cine-outro-mark"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
        aria-hidden="true"
      >
        SA
      </motion.span>
    </section>
  );
}
