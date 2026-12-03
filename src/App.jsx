import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AiLabSection } from './components/AiLabSection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CommandPalette } from './components/CommandPalette';
import { ContactPlayground } from './components/ContactPlayground';
import { CustomCursor } from './components/CustomCursor';
import { EducationSection } from './components/EducationSection';
import { FloatingShapes } from './components/FloatingShapes';
import { Footer } from './components/Footer';
import { HeroPlayground } from './components/HeroPlayground';
import { IntroCinematic } from './components/IntroCinematic';
import { CinematicHero } from './components/CinematicHero';
import { CinematicOutro } from './components/CinematicOutro';
import { Navbar } from './components/Navbar';
import { ProjectsArcade } from './components/ProjectsArcade';
import { ResumeModal } from './components/ResumeModal';
import { SkillsConstellation } from './components/SkillsConstellation';
import { playChime, playModalOpen, playPop } from './utils/sound';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [loaded, setLoaded] = useState(() => {
    try {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
      return sessionStorage.getItem('sarvada-intro-seen') === '1';
    } catch {
      return false;
    }
  });
  const [replayNonce, setReplayNonce] = useState(0);
  const [persona, setPersona] = useState('recruiter');
  const [fxEnabled, setFxEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const appRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Cute pop sound on any button/link click (only when sound is enabled)
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest('button, a, [role="button"]');
      if (el && !el.disabled) playPop(soundEnabled);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [soundEnabled]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setFxEnabled(false);
    }
  }, []);

  // GSAP ScrollTrigger choreography: top progress bar, staggered text, parallax & section transitions
  useEffect(() => {
    if (!loaded || !appRef.current) return;

    const ctx = gsap.context(() => {
      // Top scroll progress indicator
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: appRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }

      if (!fxEnabled) return;

      // Cinematic section reveals — scale + blur for a filmic entrance
      gsap.utils.toArray('.gsap-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 44, scale: 0.965, filter: 'blur(6px)' },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity,filter',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Staggered headings & subtitles
      gsap.utils.toArray('.gsap-stagger-head').forEach((head) => {
        gsap.from(head.children, {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: head,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Parallax on ambient nebulae
      gsap.to('.nebula-purple', {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: appRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
      gsap.to('.nebula-pink', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: appRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, appRef);

    return () => ctx.revert();
  }, [fxEnabled, loaded]);

  const handleToggleFx = () => {
    setFxEnabled((prev) => {
      playChime(soundEnabled, prev ? 440 : 659.25);
      return !prev;
    });
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Enabled explicitly via user click
        setTimeout(() => playChime(true, 659.25), 0);
      }
      return next;
    });
  };

  return (
    <div ref={appRef} className="app-shell">
      {!loaded && (
        <IntroCinematic
          key={replayNonce}
          onComplete={() => setLoaded(true)}
        />
      )}

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      <CustomCursor fxEnabled={fxEnabled} />
      <AmbientBackdrop fxEnabled={fxEnabled} />
      <FloatingShapes fxEnabled={fxEnabled} />

      <Navbar
        fxEnabled={fxEnabled}
        onToggleFx={handleToggleFx}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenPalette={() => {
          playModalOpen(soundEnabled);
          setPaletteOpen(true);
        }}
        onOpenResume={() => {
          playModalOpen(soundEnabled);
          window.open('/resume.html', '_blank', 'noopener');
        }}
      />

      <main>
        <CinematicHero
          fxEnabled={fxEnabled}
          soundEnabled={soundEnabled}
          onOpenResume={() => {
            playModalOpen(soundEnabled);
            window.open('/resume.html', '_blank', 'noopener');
          }}
        />

        <div className="section-divider" aria-hidden="true" />
        <AboutSection
          persona={persona}
          onChangePersona={setPersona}
          fxEnabled={fxEnabled}
          soundEnabled={soundEnabled}
        />

        <div className="section-divider" aria-hidden="true" />
        <SkillsConstellation fxEnabled={fxEnabled} soundEnabled={soundEnabled} />

        <div className="section-divider" aria-hidden="true" />
        <AiLabSection soundEnabled={soundEnabled} />

        <div className="section-divider" aria-hidden="true" />
        <ProjectsArcade fxEnabled={fxEnabled} soundEnabled={soundEnabled} />

        <div className="section-divider" aria-hidden="true" />
        <EducationSection />

        <div className="section-divider" aria-hidden="true" />
        <ContactPlayground
          soundEnabled={soundEnabled}
          onOpenResume={() => {
            playModalOpen(soundEnabled);
            window.open('/resume.html', '_blank', 'noopener');
          }}
        />
      </main>

      <CinematicOutro />

      <Footer onReplayIntro={() => {
        try {
          sessionStorage.removeItem('sarvada-intro-seen');
        } catch {
          // ignore
        }
        setLoaded(false);
        setReplayNonce((n) => n + 1);
      }} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleFx={handleToggleFx}
        fxEnabled={fxEnabled}
        onOpenResume={() => {
          playModalOpen(soundEnabled);
          window.open('/resume.html', '_blank', 'noopener');
        }}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
