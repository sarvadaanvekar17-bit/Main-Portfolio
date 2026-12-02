import { ArrowUp, FolderGit2, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

const NAV_SHORTCUTS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#ai-lab', label: 'AI Lab' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

const SOCIALS = [
  {
    href: `mailto:${PROFILE.email}`,
    label: 'Email Sarvada',
    icon: Mail,
  },
  {
    href: PROFILE.github,
    label: 'GitHub profile',
    icon: FolderGit2,
  },
  {
    href: PROFILE.linkedin,
    label: 'LinkedIn profile',
    icon: Linkedin,
  },
];

export function Footer({ onReplayIntro }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer site-footer--full">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-wordmark font-heading">
            SARVADA<span className="text-gradient">.</span>
          </span>
          <p className="footer-tagline">
            Full Stack Developer &amp; Creative Thinker — building playful, practical web experiences.
          </p>
          <div className="footer-socials">
            {SOCIALS.map(({ href, label, icon: Icon }) => (
              <MagneticButton
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                className="footer-social"
              >
                <Icon size={17} />
              </MagneticButton>
            ))}
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <span className="mono-tag footer-nav-title">Navigate</span>
          {NAV_SHORTCUTS.map((link) => (
            <a key={link.href} href={link.href} className="footer-nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-cta">
          <p className="footer-tagline" style={{ marginBottom: '0.9rem' }}>
            Have a role, idea, or collaboration in mind?
          </p>
          <MagneticButton
            href="#contact"
            className="btn-primary"
            style={{ padding: '0.55rem 1rem', fontSize: '0.78rem', borderRadius: '0.8rem' }}
          >
            <Mail size={14} />
            <span>Say Hello</span>
          </MagneticButton>
          <button
            type="button"
            onClick={scrollToTop}
            className="footer-top-btn"
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
            <span>Back to top</span>
          </button>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} {PROFILE.name} · Crafted with curiosity — all rights reserved.
        </p>
        <p className="footer-copy footer-copy--accent">
          Designed &amp; built by Sarvada, among the stars and the code.
        </p>
        {onReplayIntro && (
          <button
            type="button"
            onClick={onReplayIntro}
            className="footer-top-btn"
            style={{ marginLeft: 'auto' }}
          >
            <RotateCcw size={13} />
            <span>Replay intro</span>
          </button>
        )}
      </div>
    </footer>
  );
}
