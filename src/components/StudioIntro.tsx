import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRightIcon } from './Icons';
import './StudioIntro.css';

gsap.registerPlugin(ScrollTrigger);

export const StudioIntro: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.studio-intro__reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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

  return (
    <section className="studio-intro" ref={ref} id="studio-intro">
      <div className="container">
        <p className="eyebrow studio-intro__eyebrow studio-intro__reveal">[ Hey, just an intro ]</p>
        <h2 className="t-studio-h1 studio-intro__heading studio-intro__reveal">
          Studio<span className="accent-dot">.</span>
        </h2>

        <div className="studio-intro__content">
          <p className="t-intro-p studio-intro__text studio-intro__reveal">
            An independent studio building{' '}
            <span className="studio-intro__highlight">brands that move.</span>{' '}
            We turn sharp strategy into identities, websites and motion that people
            remember.
          </p>

          <div className="studio-intro__reveal">
            <Link to="/contact" className="dx-btn dx-btn--blue">
              <span>Get in touch</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
