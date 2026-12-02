import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { playChime, playModalOpen } from '../utils/sound';
import { TiltCard } from './TiltCard';

const CATEGORIES = ['All', 'Web App', 'Interactive Experience'];

export function ProjectsArcade({ fxEnabled, soundEnabled }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="container section gsap-reveal">
      <div className="section-header">
        <div className="gsap-stagger-head">
          <div className="section-badge">
            <Layers size={14} style={{ color: 'var(--accent)' }} />
            <span>05 / FEATURED PROJECTS</span>
          </div>
          <h2 className="section-title">
            Real builds, <span className="text-gradient">live on the web</span>
          </h2>
          <p className="section-subtitle">
            A selection of deployed projects — hover for 3D tilt, or click a card to see what each one does.
          </p>
        </div>

        <div className="segmented-bar">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  playChime(soundEnabled, 523.25);
                }}
                className={`segmented-btn ${active ? 'segmented-btn--active' : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="segmented-pill-bg"
                  />
                )}
                <span className="segmented-label">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <TiltCard
                fxEnabled={fxEnabled}
                onClick={() => {
                  setSelectedProject(project);
                  playModalOpen(soundEnabled);
                }}
                className="glass-panel gradient-ring project-card"
              >
                <div className="project-glow" style={{ background: project.gradient }} />

                <div className="project-preview-frame" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="project-preview-art" style={{ background: project.gradient }}>
                    <img
                      src={project.screenshot}
                      alt={`${project.title} screenshot`}
                      className="project-shot"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="tilt-pop" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="project-top-row">
                    <span className="section-badge" style={{ background: 'color-mix(in srgb, var(--surface) 75%, transparent)' }}>
                      <Sparkles size={12} style={{ color: 'var(--accent)' }} />
                      <span>{project.category}</span>
                    </span>
                    <span className="mono-tag" style={{ color: 'var(--text-muted)' }}>
                      {project.year}
                    </span>
                  </div>

                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="arrow-box">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <p className="project-tagline">{project.tagline}</p>
                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="project-meta" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="pill-btn pill-btn--accent project-link-btn"
                    >
                      <ExternalLink size={13} style={{ color: 'var(--accent)' }} />
                      <span>Live Demo</span>
                    </a>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="pill-btn project-link-btn"
                        style={{ color: 'var(--secondary)' }}
                      >
                        <FolderGit2 size={13} style={{ color: 'var(--secondary)' }} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="modal-backdrop"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} details`}
              className="glass-panel gradient-ring modal-card"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="pill-btn icon-btn"
                style={{ position: 'absolute', right: '1.25rem', top: '1.25rem', color: 'var(--secondary)' }}
              >
                <X size={16} />
              </button>

              <div className="section-badge" style={{ background: 'rgba(133, 139, 104,0.16)' }}>
                <span>{selectedProject.category}</span>
                <span>·</span>
                <span>{selectedProject.year}</span>
              </div>

              <h3 className="project-title" style={{ marginTop: '0.8rem', fontSize: '1.8rem' }}>
                {selectedProject.title}
              </h3>
              <p className="project-tagline">{selectedProject.tagline}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.94rem', color: 'rgba(48, 61, 50,0.92)' }}>
                {selectedProject.description}
              </p>

              <div
                style={{
                  marginTop: '1.25rem',
                  borderRadius: '1rem',
                  border: '1px solid rgba(169, 174, 145,0.2)',
                  background: 'color-mix(in srgb, var(--surface) 80%, transparent)',
                  padding: '1rem',
                }}
              >
                <div
                  className="mono-tag"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--secondary)',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  <Sparkles size={16} style={{ color: 'var(--primary)' }} />
                  <span>Key Features</span>
                </div>
                <ul className="bullet-list" style={{ marginTop: '0.75rem', gap: '0.55rem' }}>
                  {selectedProject.features.map((item) => (
                    <li key={item} className="bullet-item" style={{ fontSize: '0.84rem' }}>
                      <span className="bullet-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  marginTop: '1.4rem',
                  paddingTop: '1.2rem',
                  borderTop: '1px solid rgba(48, 61, 50,0.1)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <div className="tag-row">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="tech-tag mono-tag" style={{ color: 'var(--secondary)' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-btn"
                      style={{ color: 'var(--text-main)', padding: '0.5rem 0.85rem' }}
                    >
                      <FolderGit2 size={14} style={{ color: 'var(--secondary)' }} />
                      <span>GitHub</span>
                    </a>
                  )}
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ padding: '0.5rem 0.9rem', fontSize: '0.76rem', borderRadius: '0.75rem' }}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
