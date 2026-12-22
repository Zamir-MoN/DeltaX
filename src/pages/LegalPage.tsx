import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './SubPages.css';

export const LegalPage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <main>
      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow subpage-hero__eyebrow">[ Policies ]</p>
          <h1 className="t-studio-h1 subpage-hero__title">
            Legal<span className="accent-dot">.</span>
          </h1>
          <p className="t-body subpage-hero__desc">
            Privacy policy, terms and cookie information for Delta X Studio.
          </p>
        </div>
      </section>

      <section className="container legal-stack">
        <article id="privacy" className="legal-block">
          <h2 className="t-item-h6">Privacy Policy</h2>
          <p className="t-body" style={{ color: 'var(--text-muted)' }}>
            We collect only the contact details you voluntarily submit through our
            inquiry form or email. We never sell or share your information with
            third-party advertisers. To request deletion of your details, email
            hello@deltax.studio.
          </p>
        </article>

        <article id="terms" className="legal-block">
          <h2 className="t-item-h6">Terms</h2>
          <p className="t-body" style={{ color: 'var(--text-muted)' }}>
            All content, typography, motion studies, and visual systems showcased on
            this website remain the intellectual property of Delta X Studio and our
            respective clients. Project scopes and licensing terms are defined in
            each individual statement of work.
          </p>
        </article>

        <article id="cookies" className="legal-block">
          <h2 className="t-item-h6">Cookies</h2>
          <p className="t-body" style={{ color: 'var(--text-muted)' }}>
            This website avoids intrusive advertising trackers and relies only on
            essential browser capabilities required for smooth navigation and visual
            performance.
          </p>
        </article>
      </section>
    </main>
  );
};
