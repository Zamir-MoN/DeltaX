import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRightIcon } from './Icons';
import './FinalCTA.css';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTAProps {
  eyebrow?: string;
  line1?: string;
  line2?: string;
  ctaLabel?: string;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  eyebrow = '[ Got a brief? ]',
  line1 = "Let's cut the",
  line2 = 'noise.',
  ctaLabel = 'Get a custom quote',
}) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.cta-anim', {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="final-cta" ref={ref}>
      <div className="container final-cta__inner">
        <p className="eyebrow">{eyebrow}</p>

        <h2 className="t-cta-h2 final-cta__heading">
          <span className="final-cta__line-wrap">
            <span className="final-cta__line cta-anim">{line1}</span>
          </span>
          <span className="final-cta__line-wrap">
            <span className="final-cta__line final-cta__line--accent cta-anim">{line2}</span>
          </span>
        </h2>

        <Link to="/contact" className="dx-btn dx-btn--dark final-cta__btn">
          <span>{ctaLabel}</span>
          <span className="dx-btn__icon">
            <span className="dx-btn__arrow">
              <ArrowDownRightIcon size={13} />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
};
