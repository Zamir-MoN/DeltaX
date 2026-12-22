import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/siteData';
import './ProcessTimeline.css';

gsap.registerPlugin(ScrollTrigger);

export const ProcessTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || e.pointerType === 'touch') return;
    dragState.current = {
      active: true,
      startX: e.pageX,
      scrollLeft: track.scrollLeft,
    };
    track.classList.add('is-dragging');
    track.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.active) return;
    const dx = e.pageX - dragState.current.startX;
    track.scrollLeft = dragState.current.scrollLeft - dx * 1.15;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.active) return;
    dragState.current.active = false;
    track.classList.remove('is-dragging');
    if (track.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section className="process-section" ref={sectionRef} id="process">
      <div className="container">
        <div className="process-header">
          <p className="eyebrow process-reveal">[ Our process ]</p>
          <h2 className="t-section-h1 process-reveal">
            Studio Method<span className="accent-dot">.</span>
          </h2>
          <p className="t-body-sm process-header__desc process-reveal">
            Five clear stages, one senior team. You always know what happens next and why.
          </p>
        </div>
      </div>

      <div
        className="process-track-outer"
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label="Studio method process stages"
      >
        <div className="process-track">
          {PROCESS_STEPS.map((step) => (
            <article className="process-card process-reveal" key={step.id}>
              <div className={`process-card__art process-art--${step.variant}`} aria-hidden="true" />
              <div className="process-card__grain" aria-hidden="true" />

              <h3 className="t-item-h6 process-card__title">{step.title}</h3>

              <div className="process-card__bottom">
                <p className="t-body-sm process-card__body">{step.body}</p>
                <span className="process-card__duration">{step.duration}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="process-hint-row">
          <span className="t-mono process-hint-text">← Drag or scroll →</span>
          <span className="process-hint-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
