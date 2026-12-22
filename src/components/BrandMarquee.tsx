import React from 'react';
import { MARQUEE_BRANDS } from '../data/siteData';
import AnimatedContent from './AnimatedContent';
import './BrandMarquee.css';

export const BrandMarquee: React.FC = () => {
  return (
    <section className="marquee-section" id="trusted-brands" aria-label="Trusted brands">
      <AnimatedContent distance={28} duration={0.75} ease="power3.out" threshold={0.1}>
        <p className="eyebrow marquee-section__eyebrow">[ Trusted by 40+ ambitious brands ]</p>
      </AnimatedContent>

      <AnimatedContent distance={36} duration={0.85} delay={0.08} ease="power3.out" threshold={0.1}>
        <div className="marquee-track-wrap">
        <div className="marquee-track">
          <div className="marquee-group">
            {MARQUEE_BRANDS.map((brand, idx) => (
              <div className="marquee-cell" key={`a-${idx}`}>
                {brand.name}
              </div>
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {MARQUEE_BRANDS.map((brand, idx) => (
              <div className="marquee-cell" key={`b-${idx}`}>
                {brand.name}
              </div>
            ))}
          </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
};
