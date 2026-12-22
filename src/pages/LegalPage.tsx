import React from 'react';
import ScrollStartReveal from '../components/ScrollStartReveal';
import SubpageHero from '../components/SubpageHero';
import './SubPages.css';

export const LegalPage: React.FC = () => {
  return (
    <main>
      <SubpageHero
        eyebrow="[ Policies ]"
        title="Legal"
        description="Privacy policy, terms and cookie information for Delta X Studio."
        meta={['Privacy', 'Terms', 'Cookies']}
        scrollLabel="(Scroll ↓)"
        scrollTargetId="legal-content"
      />

      <section id="legal-content" className="container" style={{ paddingTop: 8 }}>
        <ScrollStartReveal className="legal-stack">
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
        </ScrollStartReveal>
      </section>
    </main>
  );
};
