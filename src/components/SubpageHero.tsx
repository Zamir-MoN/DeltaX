import React from 'react';
import AnimatedContent from './AnimatedContent';
import MaskRiseTitle from './MaskRiseTitle';
import { scrollBySmooth, scrollToElement } from '../utils/smoothScroll';

interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  meta?: [string, string, string];
  scrollLabel?: string;
  scrollTargetId?: string;
}

export const SubpageHero: React.FC<SubpageHeroProps> = ({
  eyebrow,
  title,
  description,
  meta = ['Brand', 'Web', 'Motion'],
  scrollLabel = '(Scroll ↓)',
  scrollTargetId,
}) => {
  const handleScroll = () => {
    if (scrollTargetId && scrollToElement(scrollTargetId, -108)) {
      return;
    }
    scrollBySmooth(Math.round(window.innerHeight * 0.72));
  };

  return (
    <section className="subpage-hero">
      <div className="subpage-hero__inner">
        <div className="subpage-hero__top">
          <AnimatedContent trigger="mount" distance={20} duration={0.68} ease="expo.out">
            <p className="eyebrow subpage-hero__eyebrow">{eyebrow}</p>
          </AnimatedContent>
          <MaskRiseTitle text={title} className="t-studio-h1 subpage-hero__title" />
        </div>

        <div className="subpage-hero__mid">
          <AnimatedContent
            className="subpage-hero__desc-wrap"
            trigger="mount"
            distance={26}
            duration={0.78}
            delay={0.14}
            ease="expo.out"
          >
            <p className="subpage-hero__desc">{description}</p>
          </AnimatedContent>
        </div>

        <div className="subpage-hero__meta">
          {meta.map((item, idx) => (
            <span
              key={item}
              className={`subpage-hero__meta-item${idx === 1 ? ' subpage-hero__meta-hide-mobile' : ''}`}
            >
              {item}
            </span>
          ))}
          <button
            type="button"
            className="subpage-hero__scroll"
            onClick={handleScroll}
          >
            {scrollLabel}
          </button>
        </div>
      </div>
    </section>
  );
};

export default SubpageHero;
