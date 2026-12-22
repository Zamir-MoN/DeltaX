import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS } from '../data/siteData';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

export const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const current = TESTIMONIALS[active];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.test-reveal', {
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

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 45) {
      setActive((prev) =>
        dx < 0 ? (prev + 1) % TESTIMONIALS.length : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
      );
    }
    touchStartX.current = null;
  };

  const counterLabel = `${String(active + 1).padStart(2, '0')} / ${String(TESTIMONIALS.length).padStart(2, '0')}`;

  return (
    <section
      className="testimonials-section"
      ref={sectionRef}
      id="testimonials"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container">
        <div className="testimonials-header">
          <p className="eyebrow test-reveal">[ Testimonials ]</p>
          <h2 className="t-section-h2 test-reveal">
            Don’t take our word for it<span className="accent-dot">*</span>
          </h2>
        </div>

        <div className="testimonials-grid test-reveal">
          <div className="testimonial-portrait">
            {TESTIMONIALS.map((item, idx) => (
              <img
                key={item.id}
                src={item.image}
                alt={item.name}
                className={`testimonial-portrait__img${idx === active ? ' testimonial-portrait__img--active' : ''}`}
                loading="lazy"
                decoding="async"
              />
            ))}
            <span className="testimonial-counter">{counterLabel}</span>
          </div>

          <div className="testimonial-content">
            <div className="testimonial-quote-wrap" key={current.id}>
              <p className="eyebrow">{current.heading}</p>
              <blockquote className="t-intro-p testimonial-quote">
                {current.quote}
              </blockquote>
            </div>

            <div className="testimonial-footer">
              <div className="testimonial-author" key={`author-${current.id}`}>
                <h3 className="t-item-h6 testimonial-author__name">{current.name}</h3>
                <p className="t-mono testimonial-author__role">{current.role}</p>
              </div>

              <div className="testimonial-thumbs" role="tablist" aria-label="Select testimonial">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === active}
                    aria-label={`View testimonial from ${item.name}`}
                    className={`testimonial-thumb${idx === active ? ' testimonial-thumb--active' : ''}`}
                    onClick={() => setActive(idx)}
                  >
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
