import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

export function IntroCinematic({ onComplete }) {
  const rootRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const kickerRef = useRef(null);
  const lineRef = useRef(null);
  const nameRef = useRef(null);
  const subRef = useRef(null);
  const prepRef = useRef(null);
  const prepBarRef = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    try { sessionStorage.setItem('sarvada-intro-seen', '1'); } catch {}
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { onComplete(); return; }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setGone(true);
          setTimeout(onComplete, 60);
        },
      });

      // PHASE 0: "Preparing experience…" — quiet loader beat
      tl.fromTo(prepRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power1.out' }, 0)
        .fromTo(prepBarRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0.2)
        .to(prepRef.current, { opacity: 0, duration: 0.45, ease: 'power1.in' }, 1.5)

      // SCENE 01-02: silk unfolds from center to full curtain
      tl.fromTo(leftRef.current,
        { xPercent: -102, scaleX: 0.96 },
        { xPercent: 0, scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 1.7)
        .fromTo(rightRef.current,
          { xPercent: 102, scaleX: 0.96 },
          { xPercent: 0, scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 1.7)
        // slow cloth drift — panels breathe gently like suspended silk
        .to(leftRef.current, {
          yPercent: -1.4, skewY: -0.6,
          duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: 1,
        }, 1.4)
        .to(rightRef.current, {
          yPercent: 1.4, skewY: 0.6,
          duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: 1,
        }, 1.4)
        // SCENE 03: signature typography
        .fromTo(kickerRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 2.0)
        .fromTo(lineRef.current,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }, 2.25)
        .fromTo(nameRef.current,
          { opacity: 0, y: 30, letterSpacing: '0.4em' },
          { opacity: 1, y: 0, letterSpacing: '0.18em', duration: 1.1, ease: 'power3.out' }, 2.7)
        .fromTo(subRef.current,
          { opacity: 0 },
          { opacity: 0.75, duration: 0.9 }, 3.3)
        // SCENE 04: curtain glides apart — the reveal
        .to(leftRef.current, { xPercent: -104, duration: 1.6, ease: 'power3.inOut' }, 4.1)
        .to(rightRef.current, { xPercent: 104, duration: 1.6, ease: 'power3.inOut' }, 4.1)
        .to(rootRef.current, { opacity: 0, duration: 0.7, ease: 'power1.inOut' }, 4.75);
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  const skip = () => {
    setGone(true);
    setTimeout(onComplete, 60);
  };

  if (gone) return null;

  return (
    <div ref={rootRef} className="silk-root" role="dialog" aria-label="Loading introduction">
      <div ref={leftRef} className="silk-panel silk-panel--left" aria-hidden="true" />
      <div ref={rightRef} className="silk-panel silk-panel--right" aria-hidden="true" />

      <div ref={prepRef} className="silk-prep">
        <span className="silk-prep-text">Preparing experience…</span>
        <span className="silk-prep-bar"><i ref={prepBarRef} /></span>
      </div>

      <div className="silk-type">
        <span ref={kickerRef} className="silk-kicker">
          Unfolding a different perspective
        </span>
        <h1 ref={lineRef} className="silk-line">
          A world of curiosity <em>&amp;</em> creation.
        </h1>
        <p ref={nameRef} className="silk-name">SARVADA ANVEKAR</p>
        <span ref={subRef} className="silk-sub">Est. 2022 — still unfolding</span>
      </div>

      <button type="button" onClick={skip} className="silk-skip">
        Skip intro →
      </button>
    </div>
  );
}
