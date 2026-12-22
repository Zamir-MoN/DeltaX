import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/siteData';
import { ArrowDownRightIcon } from './Icons';
import { ProjectCard } from './ProjectCard';
import AnimatedContent from './AnimatedContent';
import './FeaturedWork.css';

export const FeaturedWork: React.FC = () => {
  return (
    <section className="featured-work" id="work">
      <div className="container">
        <AnimatedContent
          className="featured-work__header"
          distance={40}
          duration={0.85}
          stagger={0.08}
          ease="expo.out"
          threshold={0.1}
        >
          <div className="featured-work__left">
            <p className="eyebrow">[ Selected work — 2024/26 ]</p>
            <h2 className="t-section-h1">
              Featured work<span className="accent-dot">.</span>
            </h2>
          </div>

          <div className="featured-work__right">
            <p className="t-body-sm featured-work__desc">
              Identity systems, product launches and motion-first websites for founders
              who refuse to blend in.
            </p>
            <Link to="/work" className="dx-btn dx-btn--dark">
              <span>All work</span>
              <span className="dx-btn__icon">
                <span className="dx-btn__arrow">
                  <ArrowDownRightIcon size={13} />
                </span>
              </span>
            </Link>
          </div>
        </AnimatedContent>
      </div>

      <AnimatedContent
        className="featured-work__grid"
        distance={56}
        duration={0.95}
        stagger={0.09}
        scale={0.985}
        ease="power3.out"
        threshold={0.06}
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </AnimatedContent>
    </section>
  );
};
