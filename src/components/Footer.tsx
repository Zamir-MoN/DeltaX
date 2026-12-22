import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOOTER_INDEX, FOOTER_LEGAL, FOOTER_SOCIALS } from '../data/siteData';
import AnimatedContent from './AnimatedContent';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const WORDMARK_CHARS = Array.from('Delta X');

export const Footer: React.FC = () => {
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll<HTMLElement>('.site-footer__char');
      if (!chars.length) return;

      gsap.fromTo(
        chars,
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
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer-outer" role="contentinfo">
      <div className="site-footer">
        <div className="site-footer__glow" aria-hidden="true" />

        <AnimatedContent className="site-footer__top" distance={36} duration={0.85} stagger={0.07} ease="expo.out" threshold={0.08}>
          <div className="site-footer__brand">
            <h2 className="site-footer__name">Delta X Studio</h2>
            <p className="site-footer__loc">Delhi, India</p>
            <a href="mailto:hello@deltax.studio" className="site-footer__email">
              hello@deltax.studio
            </a>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-title">Index</p>
            <div className="site-footer__links">
              {FOOTER_INDEX.map((item) => (
                <Link key={item.label} to={item.to} className="site-footer__link">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-title">Legal</p>
            <div className="site-footer__links">
              {FOOTER_LEGAL.map((item) => (
                <Link key={item.label} to={item.to} className="site-footer__link">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-title">Socials</p>
            <div className="site-footer__links">
              {FOOTER_SOCIALS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__link"
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          </div>
        </AnimatedContent>

        <div className="site-footer__wordmark-wrap" ref={wordmarkRef} aria-label="Delta X">
          <span className="site-footer__wordmark" aria-hidden="true">
            {WORDMARK_CHARS.map((ch, idx) =>
              ch === ' ' ? (
                <span key={`sp-${idx}`} className="site-footer__space">
                  {' '}
                </span>
              ) : (
                <span key={`${ch}-${idx}`} className="site-footer__char">
                  {ch}
                </span>
              )
            )}
          </span>
          <span className="site-footer__reg" aria-hidden="true">®</span>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 DELTA X</span>
          <span>38.7223° N, 9.1393° W</span>
        </div>
      </div>
    </footer>
  );
};
