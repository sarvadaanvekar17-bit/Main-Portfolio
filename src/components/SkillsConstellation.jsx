import { AnimatePresence, motion } from 'framer-motion';
import {
  Braces,
  Code2,
  GitBranch,
  Github,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wand2,
} from 'lucide-react';
import { useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import { playChime, playSparkChord } from '../utils/sound';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Programming', 'Tools', 'Additional'];

const SKILL_ICONS = {
  HTML5: Code2,
  CSS3: Palette,
  JavaScript: Braces,
  React: Layers,
  Java: Server,
  'Spring Boot': Server,
  Python: Terminal,
  Git: GitBranch,
  GitHub: Github,
  'Generative AI': Sparkles,
};

const CATEGORY_BADGES = {
  Frontend: { color: '#A9AE91', border: 'rgba(169, 174, 145,0.35)', bg: 'rgba(169, 174, 145,0.12)' },
  Backend: { color: '#626C49', border: 'rgba(133, 139, 104,0.4)', bg: 'rgba(133, 139, 104,0.15)' },
  Programming: { color: '#D98E73', border: 'rgba(217, 203, 179,0.38)', bg: 'rgba(217, 203, 179,0.14)' },
  Tools: { color: '#A9AE91', border: 'rgba(169, 174, 145,0.32)', bg: 'rgba(169, 174, 145,0.1)' },
  Additional: { color: '#D98E73', border: 'rgba(217, 203, 179,0.42)', bg: 'rgba(217, 203, 179,0.16)' },
};

export function SkillsConstellation({ fxEnabled = true, soundEnabled }) {
  const [category, setCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0]);
  const [wavePulse, setWavePulse] = useState(0);

  const visibleSkills = category === 'All' ? SKILLS : SKILLS.filter((s) => s.category === category);

  const triggerWave = () => {
    setWavePulse((w) => w + 1);
    playSparkChord(soundEnabled);
  };

  return (
    <section id="skills" className="container section gsap-reveal">
      <div className="section-header">
        <div className="gsap-stagger-head">
          <div className="section-badge">
            <Sparkles size={14} style={{ color: 'var(--primary)' }} />
            <span>03 / SKILLS PLAYGROUND</span>
          </div>
          <h2 className="section-title">
            Technologies in my <span className="text-gradient">creative toolkit</span>
          </h2>
          <p className="section-subtitle">
            Organized across Frontend, Backend, Programming, Tools, and Generative AI. Click or hover any card to explore how I use it.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
          <div className="segmented-bar">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    playChime(soundEnabled, 523.25);
                  }}
                  className={`segmented-btn ${active ? 'segmented-btn--active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-cat-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="segmented-pill-bg"
                    />
                  )}
                  <span className="segmented-label">{cat}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={triggerWave}
            className="pill-btn pill-btn--accent"
            title="Play icon wave animation"
          >
            <Wand2 size={13} />
            <span>Pulse Icons</span>
          </button>
        </div>
      </div>

      <div className="skills-layout">
        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => {
              const Icon = SKILL_ICONS[skill.name] || Code2;
              const isSelected = selectedSkill.name === skill.name;
              const catStyle = CATEGORY_BADGES[skill.category];

              return (
                <motion.button
                  layout
                  type="button"
                  key={`${skill.name}-${wavePulse}`}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    type: 'spring',
                    stiffness: 280,
                    damping: 22,
                    delay: idx * 0.035,
                  }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onMouseEnter={() => setSelectedSkill(skill)}
                  onClick={() => {
                    setSelectedSkill(skill);
                    playChime(soundEnabled, 587.33 + idx * 18);
                  }}
                  className={`glass-panel glass-hover skill-tile ${isSelected ? 'skill-tile--active' : ''}`}
                >
                  <div className="skill-tile-top">
                    <span
                      className={`skill-float-icon ${fxEnabled ? 'is-floating' : ''}`}
                      style={{
                        animationDelay: `${(idx % 5) * 0.35}s`,
                        color: skill.accent,
                        borderColor: catStyle.border,
                      }}
                    >
                      <Icon size={18} />
                    </span>

                    <span
                      className="mono-tag skill-cat-pill"
                      style={{
                        color: catStyle.color,
                        borderColor: catStyle.border,
                        background: catStyle.bg,
                      }}
                    >
                      {skill.category}
                    </span>
                  </div>

                  <div style={{ marginTop: '1.15rem' }}>
                    <div className="font-heading" style={{ fontSize: '1.02rem', fontWeight: 700 }}>
                      {skill.name}
                    </div>
                    <div style={{ marginTop: '0.2rem', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {skill.usedIn}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Context Inspector (No invented ratings or percentages) */}
        <div>
          <div className="glass-panel gradient-ring skill-inspector">
            <div className="mono-tag" style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>
              Skill Playground Context
            </div>

            <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span
                className="skill-float-icon is-floating"
                style={{
                  width: '2.75rem',
                  height: '2.75rem',
                  color: selectedSkill.accent,
                  borderColor: CATEGORY_BADGES[selectedSkill.category].border,
                }}
              >
                {(() => {
                  const SelectedIcon = SKILL_ICONS[selectedSkill.name] || Code2;
                  return <SelectedIcon size={20} />;
                })()}
              </span>
              <div>
                <h3 className="font-heading" style={{ fontSize: '1.45rem', fontWeight: 700 }}>
                  {selectedSkill.name}
                </h3>
                <span className="mono-tag" style={{ color: 'var(--secondary)' }}>
                  Category: {selectedSkill.category}
                </span>
              </div>
            </div>

            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              {selectedSkill.note}
            </p>

            <div
              style={{
                marginTop: '1.2rem',
                borderRadius: '1rem',
                border: '1px solid rgba(48, 61, 50,0.1)',
                background: 'color-mix(in srgb, var(--surface) 75%, transparent)',
                padding: '0.9rem',
              }}
            >
              <div className="mono-tag" style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Where I Apply It
              </div>
              <div style={{ marginTop: '0.25rem', fontSize: '0.88rem', fontWeight: 600, color: 'var(--secondary)' }}>
                {selectedSkill.usedIn}
              </div>
            </div>

            <div style={{ marginTop: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span className="bullet-dot" style={{ marginTop: 0, width: '0.5rem', height: '0.5rem' }} />
              <span>Focused on real projects &amp; practical problem solving.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
