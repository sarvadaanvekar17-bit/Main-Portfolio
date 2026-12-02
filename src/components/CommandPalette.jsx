import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Command,
  Copy,
  FileText,
  Layers,
  Mail,
  Search,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function CommandPalette({
  open,
  onClose,
  onToggleFx,
  fxEnabled,
  onOpenResume,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = [
    {
      id: 'hero',
      label: 'Jump to 3D & Interactive Sandbox',
      hint: '#hero-playground',
      icon: Sparkles,
      run: () => {
        document.getElementById('hero-playground')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'projects',
      label: 'Explore Featured Projects',
      hint: '#projects',
      icon: Layers,
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'ailab',
      label: 'Open AI Lab & Token Visualizer',
      hint: '#ai-lab',
      icon: Bot,
      run: () => {
        document.getElementById('ai-lab')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'education',
      label: 'View Education & Certifications',
      hint: '#education',
      icon: FileText,
      run: () => {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'contact',
      label: 'Go to Contact & Guestbook',
      hint: '#contact',
      icon: Mail,
      run: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'resume',
      label: 'View Interactive Resume Snapshot',
      hint: 'Modal',
      icon: FileText,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'email',
      label: `Copy Email (${PROFILE.email})`,
      hint: 'Clipboard',
      icon: Copy,
      run: () => {
        navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
        onClose();
      },
    },
    {
      id: 'fx',
      label: fxEnabled ? 'Switch to Calm Mode (Reduce FX)' : 'Enable Playground FX',
      hint: 'Visuals',
      icon: Wand2,
      run: () => {
        onToggleFx();
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="modal-backdrop modal-backdrop--top"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="glass-panel gradient-ring palette-card"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                borderBottom: '1px solid rgba(48, 61, 50,0.1)',
                padding: '0.9rem 1rem',
              }}
            >
              <Search size={16} style={{ color: 'var(--secondary)' }} />
              <input
                autoFocus
                type="text"
                aria-label="Search commands"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  fontSize: '0.9rem',
                  color: 'var(--text-main)',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={onClose}
                className="pill-btn icon-btn"
                style={{ border: 'none', background: 'transparent' }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ maxHeight: '20rem', overflowY: 'auto', padding: '0.5rem' }}>
              {filtered.length === 0 ? (
                <div style={{ padding: '2rem 0', textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  No matching commands.
                </div>
              ) : (
                filtered.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={action.run}
                      className="palette-row"
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Icon size={16} style={{ color: 'var(--accent)' }} />
                        <span>{action.label}</span>
                      </span>
                      <span className="mono-tag" style={{ color: 'var(--text-muted)' }}>
                        {action.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div
              className="mono-tag"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid rgba(48, 61, 50,0.1)',
                background: 'color-mix(in srgb, var(--surface) 72%, transparent)',
                padding: '0.55rem 1rem',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Command size={12} /> Playground Command Palette
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
