import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/siteData';
import { ArrowDownRightIcon } from './Icons';
import { ProjectCard } from './ProjectCard';
import './FeaturedWork.css';

gsap.registerPlugin(ScrollTrigger);

export const FeaturedWork: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.fw-head-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.fw-card-reveal', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.featured-work__grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="featured-work" ref={ref} id="work">
      <div className="container">
        <div className="featured-work__header">
          <div className="featured-work__left">
            <p className="eyebrow fw-head-reveal">[ Selected work — 2024/26 ]</p>
            <h2 className="t-section-h1 fw-head-reveal">
              Featured work<span className="accent-dot">.</span>
            </h2>
          </div>

          <div className="featured-work__right fw-head-reveal">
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
        </div>
      </div>

      <div className="featured-work__grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} className="fw-card-reveal" />
        ))}
      </div>
    </section>
  );
};
