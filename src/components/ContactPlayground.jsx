import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  FileText,
  FolderGit2,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { playChime, playSparkChord } from '../utils/sound';
import { MagneticButton } from './MagneticButton';

const DEFAULT_REACTIONS = {
  spark: 42,
  rocket: 29,
  heart: 37,
};

export function ContactPlayground({ soundEnabled, onOpenResume }) {
  const [reactions, setReactions] = useState(DEFAULT_REACTIONS);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sarvada-playground-reactions');
      if (saved) setReactions(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const bumpReaction = (key) => {
    playSparkChord(soundEnabled);
    setReactions((prev) => {
      const next = { ...prev, [key]: prev[key] + 1 };
      try {
        localStorage.setItem('sarvada-playground-reactions', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Ignore clipboard errors
    }
    setCopied(true);
    playChime(soundEnabled, 659.25);
    setTimeout(() => setCopied(false), 2200);
  };

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Please tell me your name.';
    if (!email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'That email does not look right.';
    }
    if (!message.trim()) next.message = 'Say a little something.';
    else if (message.trim().length < 10) next.message = 'A few more words, please (min 10 chars).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      playChime(soundEnabled, 220);
      return;
    }
    playSparkChord(soundEnabled);
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section id="contact" className="container section gsap-reveal" style={{ paddingBottom: '5.5rem' }}>
      <div className="glass-panel gradient-ring contact-shell">
        <div className="contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="section-badge" style={{ borderColor: 'rgba(217, 203, 179,0.38)', background: 'var(--bg)', color: 'var(--accent)' }}>
                <Sparkles size={14} />
                <span>07 / SAY HI &amp; COLLABORATE</span>
              </div>

              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Got a wild idea? Let&apos;s turn it into <span className="text-gradient">something real</span>.
              </h2>

              <p className="section-subtitle" style={{ marginTop: '0.75rem' }}>
                Looking for a CS graduate for Full Stack, Frontend, or AI Engineering roles? Drop a note, explore my code, or leave a spark in the playground!
              </p>

              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <MagneticButton
                  onClick={handleCopy}
                  className="pill-btn"
                  style={{ borderColor: 'rgba(133, 139, 104,0.45)', background: 'color-mix(in srgb, var(--surface) 80%, transparent)', color: 'var(--text-main)', padding: '0.6rem 0.95rem' }}
                >
                  {copied ? (
                    <>
                      <Check size={14} style={{ color: 'var(--accent)' }} />
                      <span style={{ color: 'var(--accent)' }}>Copied {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} style={{ color: 'var(--secondary)' }} />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </MagneticButton>

                <MagneticButton
                  href={`mailto:${PROFILE.email}`}
                  className="pill-btn"
                  style={{ background: 'color-mix(in srgb, var(--surface) 80%, transparent)', color: 'var(--secondary)', padding: '0.6rem 0.95rem' }}
                >
                  <Mail size={14} />
                  <span>Email Me</span>
                </MagneticButton>

                <MagneticButton
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                  style={{ background: 'color-mix(in srgb, var(--surface) 80%, transparent)', color: 'var(--secondary)', padding: '0.6rem 0.95rem' }}
                >
                  <FolderGit2 size={14} />
                  <span>GitHub</span>
                </MagneticButton>

                <MagneticButton
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                  style={{ background: 'color-mix(in srgb, var(--surface) 80%, transparent)', color: 'var(--secondary)', padding: '0.6rem 0.95rem' }}
                >
                  <Linkedin size={14} />
                  <span>LinkedIn</span>
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenResume}
                  className="pill-btn pill-btn--accent"
                  style={{ color: 'var(--text-main)', padding: '0.6rem 0.95rem' }}
                >
                  <FileText size={14} style={{ color: 'var(--accent)' }} />
                  <span>Resume Card</span>
                </MagneticButton>
              </div>
            </div>

            <div
              style={{
                marginTop: '2rem',
                borderRadius: '1rem',
                border: '1px solid rgba(48, 61, 50,0.1)',
                background: 'color-mix(in srgb, var(--surface) 68%, transparent)',
                padding: '1rem',
              }}
            >
              <div className="mono-tag" style={{ color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Leave a Playground Spark
              </div>
              <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {[
                  { key: 'spark', emoji: '✨', label: 'Creative' },
                  { key: 'rocket', emoji: '🚀', label: "Let's Ship" },
                  { key: 'heart', emoji: '💜', label: 'Love the Vibe' },
                ].map((item) => (
                  <motion.button
                    key={item.key}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => bumpReaction(item.key)}
                    className="pill-btn"
                    style={{
                      borderColor: 'rgba(169, 174, 145,0.28)',
                      background: 'var(--surface)',
                      color: 'var(--text-main)',
                      padding: '0.48rem 0.85rem',
                    }}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                    <span className="tech-tag mono-tag" style={{ background: 'var(--bg)', color: 'var(--secondary)' }}>
                      {reactions[item.key]}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="mono-tag" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--secondary)' }}>
                <Mail size={16} style={{ color: 'var(--primary)' }} />
                <span>Send a quick note</span>
              </div>

              <div className="form-two-col">
                <div>
                  <label htmlFor="contact-name" style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Alex from Engineering"
                    className="field-input"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div>
                  <label htmlFor="contact-email" style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    className="field-input"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Tell me about the role, team, or cool idea you're building..."
                  className="field-input"
                  style={{ resize: 'none' }}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>
            </div>

            <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="contact-success"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.12, type: 'spring', stiffness: 400, damping: 14 }}
                    className="contact-success-icon"
                  >
                    <CheckCircle2 size={20} />
                  </motion.span>
                  <div>
                    <strong>Opening your email app…</strong>
                    <span>Press send there and your note lands in my inbox.</span>
                  </div>
                </motion.div>
              ) : (
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Usually replies within 24 hours.
                </span>
              )}

              <MagneticButton type="submit" className="btn-primary">
                <Send size={15} />
                <span>Send Message</span>
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
