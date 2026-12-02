import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Box,
  Code2,
  Cpu,
  Download,
  FolderGit2,
  Linkedin,
  MousePointerClick,
  RefreshCw,
  Shuffle,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { HERO_STICKERS, PROFILE } from '../data/portfolioData';
import { playChime, playSparkChord } from '../utils/sound';
import { MagneticButton } from './MagneticButton';

const ThreeNeuralOrb = lazy(() =>
  import('./ThreeNeuralOrb').then((m) => ({ default: m.ThreeNeuralOrb }))
);

const STICKER_INITIAL_POS = [
  { x: 18, y: 24, rotate: -6 },
  { x: 162, y: 18, rotate: 5 },
  { x: 52, y: 108, rotate: 4 },
  { x: 196, y: 104, rotate: -5 },
  { x: 30, y: 190, rotate: -3 },
  { x: 175, y: 186, rotate: 7 },
];

export function HeroPlayground({
  fxEnabled,
  soundEnabled,
  onOpenResume,
}) {
  const [sandboxTab, setSandboxTab] = useState('three');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [burstCount, setBurstCount] = useState(0);
  const [gravityOn, setGravityOn] = useState(false);
  const [stickerSeed, setStickerSeed] = useState(0);
  const [vibeOutput, setVibeOutput] = useState(null);

  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const particlesRef = useRef([]);
  const stickerContainerRef = useRef(null);

  // Dynamic rotating text cycle
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIdx((i) => (i + 1) % PROFILE.rotatingPhrases.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (sandboxTab !== 'constellation') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = ['#858B68', '#A9AE91', '#626C49', '#303D32'];
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particlesRef.current.length === 0) {
        particlesRef.current = Array.from({ length: 34 }, (_, i) => ({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9,
          r: 2 + (i % 3) * 1.1,
          color: palette[i % palette.length],
        }));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let animId = 0;
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const list = particlesRef.current;
      const ptr = pointerRef.current;

      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (gravityOn) p.vy += 0.04;

        if (ptr.active && fxEnabled) {
          const dx = ptr.x - p.x;
          const dy = ptr.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            p.vx += (dx / dist) * 0.06;
            p.vy += (dy / dist) * 0.06;
          }
        }

        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += fxEnabled ? p.vx : p.vx * 0.25;
        p.y += fxEnabled ? p.vy : p.vy * 0.25;

        if (p.x < p.r || p.x > w - p.r) {
          p.vx *= -0.88;
          p.x = Math.max(p.r, Math.min(w - p.r, p.x));
        }
        if (p.y < p.r || p.y > h - p.r) {
          p.vy *= gravityOn ? -0.75 : -0.88;
          p.y = Math.max(p.r, Math.min(h - p.r, p.y));
        }
      }

      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i];
          const b = list[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 92) {
            const alpha = (1 - dist / 92) * 0.42;
            ctx.strokeStyle = `rgba(169, 174, 145, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (ptr.active) {
          const dPtr = Math.hypot(list[i].x - ptr.x, list[i].y - ptr.y);
          if (dPtr < 115) {
            const alpha = (1 - dPtr / 115) * 0.65;
            ctx.strokeStyle = `rgba(217, 203, 179, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(list[i].x, list[i].y);
            ctx.lineTo(ptr.x, ptr.y);
            ctx.stroke();
          }
        }
      }

      for (const p of list) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = fxEnabled ? 12 : 0;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [sandboxTab, fxEnabled, gravityOn]);

  const triggerBurst = (originX, originY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = originX ?? rect.width / 2;
    const cy = originY ?? rect.height / 2;

    particlesRef.current.forEach((p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.max(12, Math.hypot(dx, dy));
      const force = Math.min(7.5, 220 / dist);
      p.vx += (dx / dist) * force + (Math.random() - 0.5) * 1.8;
      p.vy += (dy / dist) * force + (Math.random() - 0.5) * 1.8;
    });
    setBurstCount((c) => c + 1);
    playChime(soundEnabled, 659.25 + (burstCount % 4) * 65);
  };

  const runVibeCheck = () => {
    playSparkChord(soundEnabled);
    setVibeOutput([
      '✓ Custom CSS3 Design Tokens: Loaded (#F5F0E3 -> #858B68 -> #A9AE91)',
      '✓ Three.js + GSAP + Motion: 60fps ready',
      '✓ AI Pipeline: Streaming SSE + grounded citations',
      '★ Recruiter Readiness: 100% — Let’s build together!',
    ]);
  };

  const sandboxTabs = [
    { id: 'three', label: '3D Orb', icon: Box },
    { id: 'constellation', label: 'Mesh', icon: Cpu },
    { id: 'stickers', label: 'Stickers', icon: MousePointerClick },
    { id: 'codedna', label: 'DNA', icon: Code2 },
  ];

  return (
    <section id="top" className="container hero-section">
      <div className="hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="status-pill">
            <span className="pulse-dot" />
            <span>{PROFILE.availability}</span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <span className="mono-tag" style={{ color: 'var(--accent)' }}>
              CS Graduate
            </span>
          </div>

          <h1 className="hero-title">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              style={{ display: 'block' }}
            >
              Hello, I&apos;m <span className="text-gradient">Sarvada Anvekar</span>.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="hero-title-sub"
            >
              {PROFILE.title}
            </motion.span>
          </h1>

          {/* Dynamic Rotating Text */}
          <div className="rotating-row" aria-live="polite">
            <span className="mono-tag" style={{ color: 'var(--text-muted)' }}>
              Currently crafting:
            </span>
            <div className="rotating-pill">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.rotatingPhrases[phraseIdx]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  className="rotating-text text-gradient"
                >
                  {PROFILE.rotatingPhrases[phraseIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="hero-desc">{PROFILE.subheadline}</p>

          {/* Hero CTAs + Social Links */}
          <div className="hero-actions">
            <MagneticButton
              href="#projects"
              onClick={() => playChime(soundEnabled, 587.33)}
              className="btn-primary"
            >
              <span>View Projects</span>
              <ArrowDownRight size={16} />
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                playChime(soundEnabled, 659.25);
                onOpenResume();
              }}
              className="btn-secondary"
            >
              <Download size={16} style={{ color: 'var(--accent)' }} />
              <span>Download Resume</span>
            </MagneticButton>

            <div className="hero-socials">
              <MagneticButton
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Sarvada Anvekar on GitHub"
                className="pill-btn"
                style={{ padding: '0.72rem 0.95rem', color: 'var(--secondary)' }}
              >
                <FolderGit2 size={16} />
                <span>GitHub</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Sarvada Anvekar on LinkedIn"
                className="pill-btn"
                style={{ padding: '0.72rem 0.95rem', color: 'var(--secondary)' }}
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        {/* Interactive Playground Console */}
        <motion.div
          id="hero-playground"
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="glass-panel gradient-ring sandbox-window">
            <div className="sandbox-bar">
              <div className="window-dots">
                <span className="dot" style={{ backgroundColor: '#626C49' }} />
                <span className="dot" style={{ backgroundColor: '#A9AE91' }} />
                <span className="dot" style={{ backgroundColor: '#858B68' }} />
                <span className="mono-tag" style={{ marginLeft: '0.4rem', color: 'var(--text-muted)' }}>
                  sandbox.jsx
                </span>
              </div>

              <div className="sandbox-tabs">
                {sandboxTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = sandboxTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setSandboxTab(tab.id);
                        playChime(soundEnabled, 622.25);
                      }}
                      className={`sandbox-tab ${active ? 'sandbox-tab--active' : ''}`}
                    >
                      <Icon size={12} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sandbox-stage" data-cursor="grab">
              {sandboxTab === 'three' && (
                <Suspense
                  fallback={
                    <div
                      className="mono-tag"
                      style={{
                        display: 'flex',
                        height: '100%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--secondary)',
                      }}
                    >
                      Initializing 3D Neural Orb...
                    </div>
                  }
                >
                  <ThreeNeuralOrb fxEnabled={fxEnabled} soundEnabled={soundEnabled} />
                </Suspense>
              )}

              {sandboxTab === 'constellation' && (
                <>
                  <canvas
                    ref={canvasRef}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      pointerRef.current = {
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top,
                        active: true,
                      };
                    }}
                    onMouseLeave={() => {
                      pointerRef.current.active = false;
                    }}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      triggerBurst(e.clientX - rect.left, e.clientY - rect.top);
                    }}
                    className="sandbox-canvas"
                    style={{ cursor: 'crosshair' }}
                  />
                  <div className="sandbox-overlay-top">
                    <span className="sandbox-chip">Move cursor · Click to pulse</span>
                    <span className="sandbox-chip" style={{ color: 'var(--accent)', borderColor: 'rgba(217, 203, 179,0.28)' }}>
                      Pulses: {burstCount}
                    </span>
                  </div>

                  <div className="sandbox-overlay-bottom">
                    <button
                      type="button"
                      onClick={() => {
                        setGravityOn((g) => !g);
                        playChime(soundEnabled, 440);
                      }}
                      className={`pill-btn ${gravityOn ? 'pill-btn--accent' : ''}`}
                    >
                      Gravity: {gravityOn ? 'On' : 'Zero-G'}
                    </button>

                    <button
                      type="button"
                      onClick={() => triggerBurst()}
                      className="btn-primary"
                      style={{ padding: '0.45rem 0.85rem', fontSize: '0.75rem', borderRadius: '0.75rem' }}
                    >
                      <Sparkles size={14} />
                      <span>Pulse Nodes</span>
                    </button>
                  </div>
                </>
              )}

              {sandboxTab === 'stickers' && (
                <div ref={stickerContainerRef} className="sticker-arena">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="sandbox-chip">Drag &amp; toss any tech sticker!</span>
                    <button
                      type="button"
                      onClick={() => {
                        setStickerSeed((s) => s + 1);
                        playChime(soundEnabled, 587.33);
                      }}
                      className="pill-btn"
                      style={{ color: 'var(--accent)' }}
                    >
                      <Shuffle size={12} />
                      <span>Reset</span>
                    </button>
                  </div>

                  {HERO_STICKERS.map((sticker, index) => {
                    const pos = STICKER_INITIAL_POS[index % STICKER_INITIAL_POS.length];
                    return (
                      <motion.div
                        key={`${sticker.id}-${stickerSeed}`}
                        drag
                        dragConstraints={stickerContainerRef}
                        dragElastic={0.25}
                        whileHover={{ scale: 1.08, cursor: 'grab' }}
                        whileDrag={{ scale: 1.14, cursor: 'grabbing', zIndex: 20 }}
                        initial={{
                          x: pos.x,
                          y: pos.y,
                          rotate: pos.rotate,
                          opacity: 0,
                          scale: 0.85,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                          rotate: pos.rotate,
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: index * 0.04 }}
                        onDragStart={() => playChime(soundEnabled, 520 + index * 35, 0.07)}
                        className="sticker-chip"
                      >
                        <span>{sticker.emoji}</span>
                        <span>{sticker.label}</span>
                        <span
                          style={{
                            width: '0.5rem',
                            height: '0.5rem',
                            borderRadius: '9999px',
                            backgroundColor: sticker.color,
                          }}
                        />
                      </motion.div>
                    );
                  })}

                  <div
                    className="mono-tag"
                    style={{
                      position: 'absolute',
                      bottom: '0.75rem',
                      left: 0,
                      right: 0,
                      textAlign: 'center',
                      color: 'var(--text-muted)',
                      pointerEvents: 'none',
                    }}
                  >
                    Built with Framer Motion spring physics
                  </div>
                </div>
              )}

              {sandboxTab === 'codedna' && (
                <div className="code-dna-box">
                  <pre className="code-pre">
                    <code>
                      <span style={{ color: '#A9AE91' }}>const</span>{' '}
                      <span style={{ color: '#303D32' }}>sarvada</span> = {'{\n'}
                      {'  '}degree: <span style={{ color: '#626C49' }}>&quot;B.E. Computer Science&quot;</span>,{'\n'}
                      {'  '}focus: [<span style={{ color: '#A9AE91' }}>&quot;Full Stack&quot;</span>,{' '}
                      <span style={{ color: '#A9AE91' }}>&quot;AI Engineering&quot;</span>],{'\n'}
                      {'  '}craft: <span style={{ color: '#626C49' }}>&quot;React + CSS3 + Three.js + GSAP&quot;</span>,{'\n'}
                      {'  '}curiosity: <span style={{ color: '#303D32' }}>Infinity</span>,{'\n'}
                      {'};'}
                    </code>
                  </pre>

                  {vibeOutput && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        borderRadius: '0.75rem',
                        border: '1px solid rgba(133, 139, 104,0.32)',
                        background: 'color-mix(in srgb, var(--surface) 90%, transparent)',
                        padding: '0.6rem 0.75rem',
                        fontSize: '0.7rem',
                        color: 'var(--secondary)',
                      }}
                    >
                      {vibeOutput.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </motion.div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                      <Terminal size={14} style={{ color: 'var(--primary)' }} />
                      <span>Ready for production teams</span>
                    </span>
                    <button
                      type="button"
                      onClick={runVibeCheck}
                      className="pill-btn pill-btn--active"
                      style={{ color: 'var(--text-main)' }}
                    >
                      <RefreshCw size={12} />
                      <span>Run Vibe Check</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
