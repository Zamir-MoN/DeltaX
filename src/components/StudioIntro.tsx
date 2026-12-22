import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRightIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import './StudioIntro.css';

export const StudioIntro: React.FC = () => {
  return (
    <section className="studio-intro" id="studio-intro">
      <div className="container">
        <AnimatedContent distance={44} duration={0.85} stagger={0.09} ease="expo.out" threshold={0.12}>
          <p className="eyebrow studio-intro__eyebrow">[ Hey, just an intro ]</p>
          <h2 className="t-studio-h1 studio-intro__heading">
            Studio<span className="accent-dot">.</span>
          </h2>
        </AnimatedContent>

        <AnimatedContent
          className="studio-intro__content"
          distance={48}
          duration={0.9}
          stagger={0.1}
          delay={0.1}
          ease="expo.out"
          threshold={0.12}
        >
          <p className="t-intro-p studio-intro__text">
            An independent studio building{' '}
            <span className="studio-intro__highlight">brands that move.</span>{' '}
            We turn sharp strategy into identities, websites and motion that people
            remember.
          </p>

          <div>
            <Link to="/contact" className="dx-btn dx-btn--blue">
              <span>Get in touch</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </Link>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};
