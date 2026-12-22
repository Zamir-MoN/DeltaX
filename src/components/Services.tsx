import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/siteData';
import { ArrowDownRightIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import './Services.css';

export const Services: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICES[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((idx + 1) % SERVICES.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((idx - 1 + SERVICES.length) % SERVICES.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(SERVICES.length - 1);
    }
  };

  return (
    <section className="services-section" id="services">
      <AnimatedContent
        className="services-card"
        distance={54}
        duration={0.92}
        scale={0.985}
        ease="expo.out"
        threshold={0.1}
      >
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
                  tabIndex={isActive ? 0 : -1}
                  className={`t-service-h4 services-nav__btn${isActive ? ' services-nav__btn--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onMouseEnter={() => {
                    if (window.innerWidth > 1024) setActiveIndex(idx);
                  }}
                >
                  <span className="services-nav__dash" aria-hidden="true" />
                  <span className="services-nav__label">{service.title}</span>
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
              <span className="services-media__caption-text">{active.caption}</span>
            </div>
          </div>

          <div className="services-details">
            <div className="services-details__body" key={active.id}>
              <p className="t-body services-details__desc">{active.description}</p>

              <div className="services-chips">
                {active.tags.map((tag, tagIdx) => (
                  <span
                    key={tag}
                    className="services-chip"
                    style={{ '--chip-index': tagIdx } as React.CSSProperties}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="services-price-row">
              <div className="services-price-slot">
                <span className="services-price" key={active.id}>
                  {active.price}
                </span>
              </div>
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
      </AnimatedContent>
    </section>
  );
};
