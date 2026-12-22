import React from 'react';
import { AboutStudio } from '../components/AboutStudio';
import { BrandMarquee } from '../components/BrandMarquee';
import { Testimonials } from '../components/Testimonials';
import { Recognition } from '../components/Recognition';
import { FinalCTA } from '../components/FinalCTA';
import './SubPages.css';

export const StudioPage: React.FC = () => {
  return (
    <main>
      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow subpage-hero__eyebrow">[ Independent since 2014 ]</p>
          <h1 className="t-studio-h1 subpage-hero__title">
            Delta X<span className="accent-dot">.</span>
          </h1>
          <p className="t-intro-p" style={{ maxWidth: 820 }}>
            A small, senior team of strategists, designers and motion directors
            working with ambitious brands everywhere.
          </p>
        </div>
      </section>

      <AboutStudio />
      <BrandMarquee />
      <Testimonials />
      <Recognition />
      <FinalCTA line1="Want to work" line2="together?" ctaLabel="Get in touch" />
    </main>
  );
};
