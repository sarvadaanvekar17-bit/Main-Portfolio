import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Bot,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PROFILE, TIMELINE } from '../data/portfolioData';
import { playChime } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

const PERSONAL_CARDS = [
  {
    id: 'cs-bg',
    icon: GraduationCap,
    label: 'Background',
    value: 'CS Engineering Graduate',
    detail: 'Algorithms, OS, DBMS, Distributed Systems & Applied ML',
    accent: 'var(--secondary)',
  },
  {
    id: 'passion',
    icon: Code2,
    label: 'Web + AI Passion',
    value: 'Full Stack & AI Engineering',
    detail: 'React, Node.js, FastAPI, RAG pipelines & streaming LLM UIs',
    accent: 'var(--primary)',
  },
  {
    id: 'mission',
    icon: Layers,
    label: 'Builder Focus',
    value: 'Practical Digital Experiences',
    detail: 'Turning complex technical concepts into intuitive, delightful tools',
    accent: 'var(--accent)',
  },
  {
    id: 'location',
    icon: MapPin,
    label: 'Availability',
    value: '2026 Grad · Open to Roles',
    detail: 'Ready for Full Stack, Frontend & AI Engineering teams',
    accent: 'var(--secondary)',
  },
];

export function AboutSection({ persona, onChangePersona, fxEnabled, soundEnabled }) {
  const sectionRef = useRef(null);
  const railFillRef = useRef(null);

  useEffect(() => {
    if (!fxEnabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (railFillRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-rail-wrap',
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.timeline-step-anim', {
        opacity: 0,
        y: 26,
        duration: 0.65,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.timeline-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [fxEnabled]);

  const activeBrief = PROFILE.personaPitch[persona];

  return (
    <section ref={sectionRef} id="about" className="container section gsap-reveal">
      {/* Header */}
      <div className="gsap-stagger-head">
        <div className="section-badge">
          <User size={14} style={{ color: 'var(--accent)' }} />
          <span>02 / ABOUT ME</span>
        </div>
        <h2 className="section-title">
          Curious mind, <span className="text-gradient">systems-first builder</span>
        </h2>
      </div>

      {/* Personal Introduction + Animated Personal Info Cards */}
      <div className="about-grid">
        <div className="glass-panel gradient-ring about-story-card">
          <div className="about-story-header">
            <span className="section-badge" style={{ background: 'rgba(133, 139, 104,0.16)' }}>
              <Sparkles size={13} style={{ color: 'var(--accent)' }} />
              <span>Personal Introduction</span>
            </span>
          </div>

          <p className="about-lead">{PROFILE.aboutIntro}</p>

          <p className="about-sub">
            My Computer Science Engineering background gives me the discipline to write clean, scalable code, while my love for design and AI keeps me experimenting with practical digital experiences that people genuinely enjoy interacting with.
          </p>

          {/* Interactive Persona Lens Switcher */}
          <div className="persona-card" style={{ marginTop: '1.5rem', background: 'color-mix(in srgb, var(--surface) 65%, transparent)', border: '1px solid rgba(48, 61, 50,0.1)' }}>
            <div className="persona-header">
              <span className="mono-tag" style={{ color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Explore My Profile As:
              </span>
              <div className="segmented-bar" style={{ padding: '0.2rem' }}>
                {['recruiter', 'engineer', 'creative'].map((mode) => {
                  const active = persona === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        onChangePersona(mode);
                        playChime(soundEnabled, mode === 'recruiter' ? 523 : mode === 'engineer' ? 587 : 659);
                      }}
                      className={`segmented-btn ${active ? 'segmented-btn--active' : ''}`}
                      style={{ textTransform: 'capitalize', padding: '0.32rem 0.72rem' }}
                    >
                      {active && (
                        <motion.span
                          layoutId="about-persona-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="segmented-pill-bg"
                        />
                      )}
                      <span className="segmented-label">{mode}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="persona-body">
              <div className="persona-badge">
                <Bot size={14} />
                <span>{activeBrief.badge}</span>
              </div>
              <p className="persona-summary">{activeBrief.summary}</p>
              <ul className="bullet-list">
                {activeBrief.bullets.map((b) => (
                  <li key={b} className="bullet-item">
                    <span className="bullet-dot" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 4 Animated Personal Information Cards */}
        <div className="about-cards-grid">
          {PERSONAL_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -4, scale: 1.015 }}
                className="glass-panel glass-hover info-bento-card"
              >
                <div className="info-card-icon" style={{ color: card.accent }}>
                  <Icon size={18} />
                </div>
                <div className="mono-tag" style={{ marginTop: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {card.label}
                </div>
                <h3 className="font-heading" style={{ marginTop: '0.25rem', fontSize: '1.05rem', fontWeight: 700 }}>
                  {card.value}
                </h3>
                <p style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {card.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Creative Timeline */}
      <div style={{ marginTop: '3.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <Compass size={16} style={{ color: 'var(--accent)' }} />
          <h3 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            Creative <span className="text-gradient">Timeline</span>
          </h3>
        </div>

        <div className="timeline-rail-wrap" aria-hidden="true" style={{ marginTop: '1.35rem' }}>
          <div className="timeline-rail-track">
            <div ref={railFillRef} className="timeline-rail-fill" />
          </div>
          <div className="timeline-nodes-row">
            {TIMELINE.map((step, idx) => (
              <div key={step.id} className="timeline-node">
                <span className="timeline-node-dot" />
                <span className="mono-tag" style={{ color: 'var(--secondary)', fontSize: '0.68rem' }}>
                  0{idx + 1} · {step.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="timeline-grid" style={{ marginTop: '1.25rem' }}>
          {TIMELINE.map((step) => (
            <div
              key={step.id}
              className="glass-panel glass-hover timeline-card timeline-step-anim"
            >
              <div>
                <div className="project-top-row">
                  <span className="section-badge" style={{ background: 'rgba(133, 139, 104,0.16)', fontWeight: 600 }}>
                    {step.badge}
                  </span>
                  <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                    {step.period}
                  </span>
                </div>

                <h4 className="font-heading" style={{ marginTop: '1rem', fontSize: '1.15rem', fontWeight: 700 }}>
                  {step.title}
                </h4>
                <p style={{ marginTop: '0.25rem', fontSize: '0.76rem', fontWeight: 500, color: 'var(--secondary)' }}>
                  {step.subtitle}
                </p>
                <p style={{ marginTop: '0.75rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  {step.description}
                </p>
              </div>

              <ul
                className="bullet-list"
                style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(48, 61, 50,0.1)' }}
              >
                {step.highlights.map((h) => (
                  <li key={h} className="bullet-item" style={{ color: 'rgba(48, 61, 50,0.86)' }}>
                    <Sparkles size={14} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.15rem' }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
