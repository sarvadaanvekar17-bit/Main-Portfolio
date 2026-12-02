import { AnimatePresence, motion } from 'framer-motion';
import { Printer, Sparkles, X } from 'lucide-react';
import { PROFILE, PROJECTS, SKILLS, TIMELINE } from '../data/portfolioData';

export function ResumeModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="modal-backdrop"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Resume snapshot"
            className="glass-panel gradient-ring modal-card"
            style={{ maxWidth: '48rem' }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                borderBottom: '1px solid rgba(48, 61, 50,0.1)',
                paddingBottom: '1.25rem',
              }}
            >
              <div>
                <div className="mono-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent)' }}>
                  <Sparkles size={14} />
                  <span>INTERACTIVE RESUME SNAPSHOT</span>
                </div>
                <h2 className="font-heading" style={{ marginTop: '0.3rem', fontSize: '1.8rem', fontWeight: 700 }}>
                  {PROFILE.name}
                </h2>
                <p style={{ marginTop: '0.2rem', fontSize: '0.9rem', color: 'var(--secondary)' }}>
                  {PROFILE.title}
                </p>
                <p className="mono-tag" style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>
                  {PROFILE.email} · {PROFILE.location}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-primary"
                  style={{ padding: '0.5rem 0.9rem', fontSize: '0.76rem', borderRadius: '0.75rem' }}
                >
                  <Printer size={14} />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume snapshot"
                  className="pill-btn icon-btn"
                  style={{ color: 'var(--secondary)' }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.4rem', fontSize: '0.88rem' }}>
              <div>
                <h3 className="mono-tag" style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>
                  Summary
                </h3>
                <p style={{ marginTop: '0.45rem', color: 'var(--text-muted)' }}>{PROFILE.subheadline}</p>
              </div>

              <div>
                <h3 className="mono-tag" style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>
                  Education &amp; Growth
                </h3>
                <div className="form-two-col" style={{ marginTop: '0.65rem' }}>
                  {TIMELINE.slice(0, 2).map((t) => (
                    <div
                      key={t.id}
                      style={{
                        borderRadius: '1rem',
                        border: '1px solid rgba(48, 61, 50,0.1)',
                        background: 'color-mix(in srgb, var(--surface) 72%, transparent)',
                        padding: '0.85rem',
                      }}
                    >
                      <div className="mono-tag" style={{ color: 'var(--secondary)' }}>
                        {t.period}
                      </div>
                      <div style={{ marginTop: '0.25rem', fontWeight: 600 }}>{t.title}</div>
                      <div style={{ marginTop: '0.15rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {t.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mono-tag" style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>
                  Key Projects
                </h3>
                <div style={{ marginTop: '0.65rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {PROJECTS.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        borderRadius: '1rem',
                        border: '1px solid rgba(48, 61, 50,0.1)',
                        background: 'color-mix(in srgb, var(--surface) 72%, transparent)',
                        padding: '0.85rem',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <strong>
                          {p.title}{' '}
                          <span style={{ fontWeight: 400, color: 'var(--secondary)' }}>— {p.tagline}</span>
                        </strong>
                        <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                          {p.category}
                        </span>
                      </div>
                      <p style={{ marginTop: '0.25rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mono-tag" style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>
                  Technical Stack
                </h3>
                <div className="tag-row" style={{ marginTop: '0.65rem' }}>
                  {SKILLS.map((s) => (
                    <span key={s.name} className="tech-tag mono-tag" style={{ color: 'var(--secondary)' }}>
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
