import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LiquidGradientCanvas } from './LiquidGradientCanvas';
import { ArrowDownRightIcon } from './Icons';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const HERO_WORDMARK_CHARS = Array.from('Delta X');

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        '.hero__eyebrow',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.05
      )
        .fromTo(
          '.hero__headline-inner',
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
          0.12
        )
        .fromTo(
          '.hero__description',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85 },
          0.32
        )
        .fromTo(
          '.hero__cta',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.42
        )
        .fromTo(
          '.hero__meta-bar > *',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.06 },
          0.48
        )
        .fromTo(
          '.hero__char',
          {
            yPercent: 100,
            opacity: 0,
            willChange: 'transform, opacity',
          },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.055,
            ease: 'expo.out',
            clearProps: 'transform,opacity,willChange',
          },
          0.32
        );

      // Subtle scroll parallax on mega wordmark
      gsap.to('.hero__wordmark-wrap', {
        y: 44,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const target = document.getElementById('trusted-brands');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" ref={heroRef} id="top">
      <div className="hero__bg">
        <img
          src="/images/V8EPyNif2vezxje5u5DKDMUlxs.png"
          alt=""
          className="hero__fallback"
          fetchPriority="high"
          decoding="async"
        />
        <LiquidGradientCanvas className="hero__canvas" />
        <div className="hero__vignette" />
      </div>

      <div className="hero__top">
        <p className="hero__eyebrow">[ YOUR OWN CREATIVE AGENCY ]</p>

        <div className="hero__main-row">
          <h1 className="hero__headline">
            <span className="hero__headline-line">
              <span className="hero__headline-inner">Brands that refuse</span>
            </span>
            <span className="hero__headline-line">
              <span className="hero__headline-inner">
                to blend in<span className="accent-dot">.</span>
              </span>
            </span>
          </h1>

          <div className="hero__aside">
            <p className="hero__description">
              Delta X builds motion-driven brand systems, uniting strategy,
              identity, web and motion into one evolving brand.
            </p>
            <Link to="/work" className="dx-btn dx-btn--dark hero__cta">
              <span>View projects</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="hero__bottom">
        <div className="hero__meta-bar">
          <span>Strategy</span>
          <span className="hero__meta-hide-mobile">Identity</span>
          <span className="hero__meta-hide-mobile">Web &amp; Motion</span>
          <span>Lisbon, PT</span>
          <button type="button" className="hero__scroll" onClick={scrollToNext}>
            <span>(Scroll to explore</span>
            <span className="hero__scroll-arrow">↓</span>
            <span>)</span>
          </button>
        </div>

        <div className="hero__wordmark-wrap" aria-label="Delta X">
          <span className="hero__wordmark" aria-hidden="true">
            {HERO_WORDMARK_CHARS.map((ch, idx) =>
              ch === ' ' ? (
                <span key={`sp-${idx}`} className="hero__space">
                  {' '}
                </span>
              ) : (
                <span key={`${ch}-${idx}`} className="hero__char">
                  {ch}
                </span>
              )
            )}
          </span>
          <span className="hero__reg" aria-hidden="true">®</span>
        </div>
      </div>
    </section>
  );
};
