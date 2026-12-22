import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOUNDER_DATA, STUDIO_STATS } from '../data/siteData';
import './AboutStudio.css';

gsap.registerPlugin(ScrollTrigger);

export const AboutStudio: React.FC = () => {
  const [flipped, setFlipped] = useState(false);
  const [counts, setCounts] = useState(STUDIO_STATS.map((s) => s.value));
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 76%',
          once: true,
        },
      });

      // Count-up animation triggered once on scroll
      const obj = { p: 0 };
      ScrollTrigger.create({
        trigger: '.about-stats',
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            p: 1,
            duration: 0.9,
            ease: 'expo.out',
            onUpdate: () => {
              setCounts(STUDIO_STATS.map((s) => Math.round(s.value * obj.p)));
            },
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" ref={sectionRef} id="studio">
      <div className="about-shell">
        <div className="about-header">
          <p className="eyebrow eyebrow--muted-dark about-reveal">[ About us ]</p>
          <div className="about-header__row">
            <h2 className="t-section-h2 about-reveal">
              Small team. Big footprint<span className="accent-dot">.</span>
            </h2>
            <p className="t-mono about-header__meta about-reveal">
              Est. 2014 — Lisbon / Remote
            </p>
          </div>
        </div>

        <div className="about-grid">
          {/* Card 1: Stats */}
          <div className="about-card about-stats about-reveal">
            {STUDIO_STATS.map((stat, idx) => (
              <div className="about-stat" key={stat.label}>
                <p className="t-section-h2 about-stat__num">
                  {counts[idx]}
                  <span className="accent-dot">{stat.suffix}</span>
                </p>
                <p className="t-mono about-stat__label">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Card 2: Interactive Polaroid Flip Card */}
          <div className="about-card about-polaroid-cell about-reveal">
            <div
              className="polaroid-stage"
              role="button"
              tabIndex={0}
              aria-label={`Flip photo card of ${FOUNDER_DATA.name}`}
              aria-pressed={flipped}
              onClick={() => setFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((prev) => !prev);
                }
              }}
            >
              <div className={`polaroid-card${flipped ? ' polaroid-card--flipped' : ''}`}>
                <div className="polaroid-face polaroid-face--front">
                  <img
                    src={FOUNDER_DATA.image}
                    alt={FOUNDER_DATA.name}
                    className="polaroid-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="polaroid-caption">{FOUNDER_DATA.name}</span>
                </div>

                <div className="polaroid-face polaroid-face--back">
                  <p className="polaroid-note">{FOUNDER_DATA.backNote}</p>
                </div>
              </div>
            </div>
            <p className="polaroid-hint">
              {flipped ? '[ click to flip back ]' : '[ click on the image ]'}
            </p>
          </div>

          {/* Card 3: Studio Info */}
          <div className="about-card about-info about-reveal">
            <div className="about-info__top">
              <h3 className="t-card-h5 about-info__heading">
                {FOUNDER_DATA.locationHeading}
              </h3>

              <div className="about-badge">
                <span className="about-badge__dot" aria-hidden="true" />
                <span>{FOUNDER_DATA.availability}</span>
              </div>

              <p className="t-body-sm about-info__bio">{FOUNDER_DATA.bio}</p>
            </div>

            <div className="about-info__author">
              <p className="about-info__name">{FOUNDER_DATA.name}</p>
              <p className="t-mono about-info__role">{FOUNDER_DATA.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
