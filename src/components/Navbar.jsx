import { motion } from 'framer-motion';
import { Command, Moon, Send, Sun, Volume2, VolumeX, Wand2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { playChime } from '../utils/sound';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { id: 'top', href: '#top', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export function Navbar({
  fxEnabled,
  onToggleFx,
  soundEnabled,
  onToggleSound,
  onOpenPalette,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
  );

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try { localStorage.setItem('sarvada-theme', next); } catch {}
  };

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header container">
      <nav className="glass-panel navbar-pill" aria-label="Primary Navigation">
        {/* Creative Brand Logo: SARVADA. */}
        <a
          href="#top"
          onClick={() => {
            setActiveId('top');
            playChime(soundEnabled, 587.33);
          }}
          className="brand-link"
        >
          <span className="brand-wordmark font-heading">
            SARVADA<span className="text-gradient">.</span>
          </span>
        </a>

        {/* Animated Active Navigation Links */}
        <div className="nav-links">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => {
                  setActiveId(link.id);
                  playChime(soundEnabled, 493.88);
                }}
                className={`nav-link nav-link--animated ${isActive ? 'is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="nav-active-bg"
                  />
                )}
                <span className="nav-link-text">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Controls + Magnetic Contact Button */}
        <div className="nav-controls">
          <button
            type="button"
            onClick={onToggleFx}
            title={fxEnabled ? 'Switch to Calm Mode' : 'Enable Playground FX'}
            className={`pill-btn hide-mobile ${fxEnabled ? 'pill-btn--active' : ''}`}
          >
            <Wand2 size={14} />
            <span>{fxEnabled ? 'FX' : 'Calm'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="pill-btn icon-btn"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute UI chimes' : 'Enable subtle UI chimes'}
            aria-label={soundEnabled ? 'Mute UI chimes' : 'Enable subtle UI chimes'}
            className={`pill-btn icon-btn ${soundEnabled ? 'pill-btn--accent' : ''}`}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            title="Open Command Palette (Ctrl+K)"
            className="pill-btn hide-mobile"
            style={{ borderColor: 'rgba(133, 139, 104,0.38)', color: 'var(--secondary)' }}
          >
            <Command size={14} />
            <span className="mono-tag">⌘K</span>
          </button>

          <MagneticButton
            href="#contact"
            onClick={() => {
              setActiveId('contact');
              playChime(soundEnabled, 659.25);
            }}
            className="btn-primary hide-mobile"
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.76rem', borderRadius: '0.75rem' }}
          >
            <Send size={13} />
            <span>Let&apos;s Talk</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            className="pill-btn mobile-toggle"
            style={{ color: 'var(--secondary)' }}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel mobile-menu"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => {
                  setActiveId(link.id);
                  setMobileOpen(false);
                }}
                className={`nav-link ${isActive ? 'mobile-nav-active' : ''}`}
                style={{ fontSize: '0.9rem', padding: '0.55rem 0.85rem' }}
              >
                {link.label}
              </a>
            );
          })}
          <div className="mobile-menu-actions">
            <button
              type="button"
              onClick={() => {
                onToggleFx();
                setMobileOpen(false);
              }}
              className="pill-btn pill-btn--active"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              {fxEnabled ? 'FX On' : 'Calm Mode'}
            </button>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary"
              style={{ flex: 1, justifyContent: 'center', padding: '0.48rem 0.85rem', fontSize: '0.78rem' }}
            >
              Let&apos;s Talk
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
