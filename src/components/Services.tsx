import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/siteData';
import { ArrowDownRightIcon } from './Icons';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

export const Services: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const active = SERVICES[activeIndex];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-card', {
        y: 40,
        opacity: 0,
        duration: 0.9,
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
    <section className="services-section" ref={sectionRef} id="services">
      <div className="services-card">
        <div className="services-card__top">
          <p className="eyebrow services-card__eyebrow">[ What we do ]</p>
          <h2 className="t-section-h1 services-card__heading">
            Services<span className="accent-dot-dark">.</span>
          </h2>
        </div>

        <div className="services-card__grid">
          <div className="services-nav" role="tablist" aria-label="Services">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`t-service-h4 services-nav__btn${isActive ? ' services-nav__btn--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => {
                    if (window.innerWidth > 1024) setActiveIndex(idx);
                  }}
                >
                  <span className="services-nav__dash" aria-hidden="true" />
                  <span>{service.title}</span>
                </button>
              );
            })}
          </div>

          <div className="services-media" role="tabpanel">
            {SERVICES.map((service, idx) => (
              <img
                key={service.id}
                src={service.image}
                alt={service.alt}
                className={`services-media__img${idx === activeIndex ? ' services-media__img--active' : ''}`}
                loading="lazy"
                decoding="async"
              />
            ))}
            <div className="services-media__caption" key={active.id}>
              {active.caption}
            </div>
          </div>

          <div className="services-details">
            <div className="services-details__body" key={active.id}>
              <p className="t-body services-details__desc">{active.description}</p>

              <div className="services-chips">
                {active.tags.map((tag) => (
                  <span key={tag} className="services-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="services-price-row">
              <span className="services-price">{active.price}</span>
              <Link to={`/services#${active.id}`} className="dx-btn dx-btn--dark">
                <span>Explore</span>
                <span className="dx-btn__icon">
                  <span className="dx-btn__arrow">
                    <ArrowDownRightIcon size={13} />
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
