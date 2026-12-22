import React, { useEffect, useState } from 'react';
import { PROCESS_STEPS } from '../data/siteData';
import { renderProcessCardDataUrl } from '../utils/renderProcessCard';
import FlexCarousel, { type FlexCarouselItem } from './FlexCarousel';
import AnimatedContent from './AnimatedContent';
import './ProcessTimeline.css';

export const ProcessTimeline: React.FC = () => {
  const [items, setItems] = useState<FlexCarouselItem[]>([]);

  useEffect(() => {
    let active = true;

    const build = async () => {
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed with fallback fonts if font loading throws
        }
      }
      if (!active) return;
      const rendered: FlexCarouselItem[] = PROCESS_STEPS.map((step) => ({
        src: renderProcessCardDataUrl(step),
        alt: `${step.title} — ${step.body}`,
        title: step.title,
        subtitle: step.duration,
      }));
      setItems(rendered);
    };

    build();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="process-section" id="process">
      <div className="container">
        <AnimatedContent
          className="process-header"
          distance={40}
          duration={0.85}
          stagger={0.08}
          ease="expo.out"
          threshold={0.1}
        >
          <p className="eyebrow">[ Our process ]</p>
          <h2 className="t-section-h1">
            Studio Method<span className="accent-dot">.</span>
          </h2>
          <p className="t-body-sm process-header__desc">
            Five clear stages, one senior team. You always know what happens next and why.
          </p>
        </AnimatedContent>
      </div>

      <div className="process-carousel-stage">
        {items.length > 0 && (
          <FlexCarousel
            items={items}
            preset="liquid"
            intro="rise"
            fit="natural"
            cardHeight={0.62}
            gap={14}
            radius={18}
            squeeze={0.2}
            focusOnClick
            captions
            captureWheel={false}
          />
        )}
      </div>

      <div className="container">
        <div className="process-hint-row">
          <span className="t-mono process-hint-text">← Drag, click or scroll →</span>
          <span className="process-hint-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
