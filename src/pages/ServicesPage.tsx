import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SERVICES } from '../data/siteData';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { ArrowDownRightIcon } from '../components/Icons';
import './SubPages.css';

export const ServicesPage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [hash]);

  return (
    <main>
      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow subpage-hero__eyebrow">[ Capabilities ]</p>
          <h1 className="t-studio-h1 subpage-hero__title">
            Services<span className="accent-dot">.</span>
          </h1>
          <p className="t-body subpage-hero__desc">
            Four disciplines, one senior team. Hire us for a single sprint or the
            whole journey from first workshop to launch day.
          </p>
        </div>
      </section>

      <section className="container service-detail-list">
        {SERVICES.map((service) => (
          <article key={service.id} id={service.id} className="service-detail-card">
            <div className="service-detail-card__content">
              <p className="eyebrow">{service.caption} · {service.timeline}</p>
              <h2 className="t-section-h2">
                {service.title}
                <span className="accent-dot">.</span>
              </h2>
              <p className="t-body" style={{ color: 'var(--text-muted)' }}>
                {service.description}
              </p>

              <ul className="service-detail-card__list">
                {service.deliverables.map((d) => (
                  <li key={d} className="t-body-sm">
                    {d}
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 8, flexWrap: 'wrap' }}>
                <span className="t-mono" style={{ color: 'var(--text-primary)' }}>
                  {service.price}
                </span>
                <Link to="/contact" className="dx-btn dx-btn--dark">
                  <span>Book this scope</span>
                  <span className="dx-btn__icon">
                    <span className="dx-btn__arrow">
                      <ArrowDownRightIcon size={13} />
                    </span>
                  </span>
                </Link>
              </div>
            </div>

            <div className="service-detail-card__media">
              <img src={service.image} alt={service.alt} loading="lazy" />
            </div>
          </article>
        ))}
      </section>

      <ProcessTimeline />
      <FAQ />
      <FinalCTA />
    </main>
  );
};
