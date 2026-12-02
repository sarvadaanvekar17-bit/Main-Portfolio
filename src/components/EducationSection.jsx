import { GraduationCap, Award } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="container section gsap-reveal">
      <div className="section-header">
        <div className="gsap-stagger-head">
          <div className="section-badge">
            <GraduationCap size={14} style={{ color: 'var(--accent)' }} />
            <span>06 / EDUCATION &amp; CERTIFICATIONS</span>
          </div>
          <h2 className="section-title">
            Learning, <span className="text-gradient">one semester at a time</span>
          </h2>
          <p className="section-subtitle">
            Academic foundation and verified certifications that shaped how I build.
          </p>
        </div>
      </div>

      <div className="education-grid">
        {EDUCATION.map((edu) => (
          <article key={edu.id} className="glass-panel gradient-ring edu-card">
            <div className="edu-icon" aria-hidden="true">
              <GraduationCap size={22} />
            </div>
            <span className="mono-tag edu-period">{edu.period}</span>
            <h3 className="edu-title">{edu.degree}</h3>
            <p className="edu-institution">{edu.institution}</p>
            <p className="edu-desc">{edu.description}</p>
          </article>
        ))}

        {CERTIFICATIONS.map((cert) => (
          <article key={cert.id} className="glass-panel gradient-ring edu-card">
            <div className="edu-icon" aria-hidden="true">
              <Award size={22} />
            </div>
            <span className="mono-tag edu-period">{cert.year}</span>
            <h3 className="edu-title">{cert.title}</h3>
            <p className="edu-institution">{cert.issuer}</p>
            <p className="edu-desc">{cert.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
