import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/siteData';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { ArrowDownRightIcon } from '../components/Icons';
import ScrollStartReveal from '../components/ScrollStartReveal';
import AnimatedContent from '../components/AnimatedContent';
import SubpageHero from '../components/SubpageHero';
import { scrollToElement } from '../utils/smoothScroll';
import './SubPages.css';

const PACE_TIERS = [
  {
    eyebrow: '01 — Sprint',
    title: 'One focused problem, solved fast.',
    body: 'A two to three week engagement for a naming sprint, a positioning reset or a campaign idea. Fixed scope, quick decisions.',
    duration: '2–3 weeks',
    serviceParam: 'Brand Strategy',
    variant: 'dark' as const,
  },
  {
    eyebrow: '02 — Full brand',
    title: 'From first workshop to launch day.',
    body: 'Strategy, identity, website and launch assets, sequenced in one calm room with one team all the way through.',
    duration: '6–10 weeks',
    serviceParam: 'Full Brand Journey',
    variant: 'blue' as const,
  },
  {
    eyebrow: '03 — Partnership',
    title: 'Ongoing support after launch.',
    body: 'A monthly retainer for teams that need regular design, motion and web updates without hiring in-house.',
    duration: 'Monthly',
    serviceParam: 'Full Brand Journey',
    variant: 'dark' as const,
  },
];

export const ServicesPage: React.FC = () => {
  const jumpToService = (id: string) => {
    scrollToElement(id, -108);
  };

  return (
    <main>
      <SubpageHero
        eyebrow="[ What we do ]"
        title="Services"
        description="Four disciplines, one senior team. Hire us for a single sprint or the whole journey from first workshop to launch day."
        meta={['Strategy', 'Identity', 'Web & Motion']}
        scrollLabel="(4 Services ↓)"
        scrollTargetId="services-list"
      />

      <ScrollStartReveal id="services-list" className="svc-jump-wrap">
        <div className="svc-shell">
          <p className="eyebrow svc-jump__eyebrow">[ Jump to a service ]</p>
          <div className="svc-jump__grid">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                className="svc-jump__item"
                onClick={() => jumpToService(service.id)}
              >
                <div className="svc-jump__top">
                  <span className="svc-jump__num">{service.number}</span>
                  <span className="svc-jump__arrow" aria-hidden="true">↓</span>
                </div>
                <div className="svc-jump__bottom">
                  <span className="svc-jump__title">{service.title}</span>
                  <span className="svc-jump__price">{service.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </ScrollStartReveal>

      <div className="svc-bands">
        {SERVICES.map((service, idx) => {
          const isDark = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`svc-band${isDark ? ' svc-band--dark' : ' svc-band--light'}`}
            >
              <AnimatedContent
                className="svc-band__inner"
                distance={48}
                duration={0.88}
                ease="expo.out"
                threshold={0.08}
              >
                <div className="svc-band__header">
                  <p className={`eyebrow${isDark ? ' eyebrow--muted-dark' : ''}`}>
                    [ {service.number} / Service ]
                  </p>
                  <h2 className="svc-band__title">
                    {service.title}
                    <span className="accent-dot">.</span>
                  </h2>
                </div>

                <div className="svc-band__grid">
                  <div className="svc-band__media">
                    <img src={service.image} alt={service.alt} loading="lazy" decoding="async" />
                  </div>

                  <div className="svc-band__content">
                    <p className="svc-band__lead">{service.description}</p>
                    <p className="svc-band__body">{service.longDescription}</p>

                    <div className="svc-included">
                      <p className={`eyebrow svc-included__label${isDark ? ' eyebrow--muted-dark' : ''}`}>
                        What’s included
                      </p>
                      <ul className="svc-included__list">
                        {service.deliverables.map((item, dIdx) => (
                          <li key={item} className="svc-included__row">
                            <span className="svc-included__num">
                              {String(dIdx + 1).padStart(2, '0')}
                            </span>
                            <span className="svc-included__text">{item}</span>
                            <span className="svc-included__dot" aria-hidden="true" />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="svc-meta">
                      <div className="svc-meta__col">
                        <span className="svc-meta__label">Timeline</span>
                        <span className="svc-meta__value">{service.timeline}</span>
                      </div>
                      <div className="svc-meta__col">
                        <span className="svc-meta__label">Investment</span>
                        <span className="svc-meta__value">{service.price}</span>
                      </div>
                      <div className="svc-meta__col">
                        <span className="svc-meta__label">Ideal for</span>
                        <span className="svc-meta__value">{service.idealFor}</span>
                      </div>
                    </div>

                    <div className="svc-band__cta">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className={`dx-btn ${isDark ? 'dx-btn--light' : 'dx-btn--dark'}`}
                      >
                        <span>{service.ctaLabel}</span>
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
        })}
      </div>

      <section className="svc-pace">
        <div className="svc-shell">
          <AnimatedContent
            className="svc-pace__head"
            distance={36}
            duration={0.82}
            ease="expo.out"
            threshold={0.1}
          >
            <div>
              <p className="eyebrow svc-pace__eyebrow">[ Ways to work together ]</p>
              <h2 className="svc-pace__title">
                Pick your pace<span className="accent-dot">.</span>
              </h2>
            </div>
            <p className="svc-pace__desc">
              Hire us for one focused sprint, the full journey, or ongoing support
              after launch.
            </p>
          </AnimatedContent>

          <AnimatedContent
            className="svc-pace__grid"
            distance={44}
            duration={0.85}
            stagger={0.09}
            scale={0.985}
            ease="power3.out"
            threshold={0.08}
          >
            {PACE_TIERS.map((tier) => {
              const isBlue = tier.variant === 'blue';
              return (
                <article
                  key={tier.eyebrow}
                  className={`svc-pace-card${isBlue ? ' svc-pace-card--blue' : ' svc-pace-card--dark'}`}
                >
                  <div className="svc-pace-card__top">
                    <p className="svc-pace-card__eyebrow">{tier.eyebrow}</p>
                    <h3 className="svc-pace-card__title">{tier.title}</h3>
                  </div>

                  <div className="svc-pace-card__bottom">
                    <p className="svc-pace-card__body">{tier.body}</p>
                    <div className="svc-pace-card__footer">
                      <span className="svc-pace-card__duration">{tier.duration}</span>
                      <Link
                        to={`/contact?service=${encodeURIComponent(tier.serviceParam)}`}
                        className={`dx-btn ${isBlue ? 'dx-btn--dark' : 'dx-btn--light'}`}
                      >
                        <span>Enquire</span>
                        <span className="dx-btn__icon">
                          <span className="dx-btn__arrow">
                            <ArrowDownRightIcon size={13} />
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </AnimatedContent>
        </div>
      </section>

      <ProcessTimeline />
      <FAQ />
      <FinalCTA />
    </main>
  );
};
