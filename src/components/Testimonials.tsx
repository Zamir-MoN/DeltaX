import React, { useRef, useState } from 'react';
import { TESTIMONIALS } from '../data/siteData';
import AnimatedContent from './AnimatedContent';
import './Testimonials.css';

export const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const current = TESTIMONIALS[active];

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
      id="testimonials"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container">
        <AnimatedContent className="testimonials-header" distance={40} duration={0.85} stagger={0.08} ease="expo.out" threshold={0.1}>
          <p className="eyebrow">[ Testimonials ]</p>
          <h2 className="t-section-h2">
            Don’t take our word for it<span className="accent-dot">*</span>
          </h2>
        </AnimatedContent>

        <AnimatedContent className="testimonials-grid" distance={48} duration={0.9} stagger={0.12} ease="power3.out" threshold={0.08}>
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
        </AnimatedContent>
      </div>
    </section>
  );
};
