import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/siteData';
import { FinalCTA } from '../components/FinalCTA';
import { ArrowDownRightIcon } from '../components/Icons';
import './SubPages.css';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main>
      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow subpage-hero__eyebrow">
            [ {project.client} — {project.year} ]
          </p>
          <h1 className="t-section-h1 subpage-hero__title">
            {project.title}
            <span className="accent-dot">.</span>
          </h1>
          <p className="t-intro-p" style={{ maxWidth: 820 }}>
            {project.summary}
          </p>
        </div>
      </section>

      <div className="case-hero-img-wrap">
        <img src={project.image} alt={project.alt} className="case-hero-img" />
      </div>

      <section className="container">
        <div className="case-meta-grid">
          <div className="case-meta-item">
            <span className="eyebrow">Client</span>
            <span className="t-body">{project.client}</span>
          </div>
          <div className="case-meta-item">
            <span className="eyebrow">Discipline</span>
            <span className="t-body">{project.categories}</span>
          </div>
          <div className="case-meta-item">
            <span className="eyebrow">Year</span>
            <span className="t-body">{project.year}</span>
          </div>
          <div className="case-meta-item">
            <span className="eyebrow">Studio</span>
            <span className="t-body">Delta X</span>
          </div>
        </div>

        <div className="case-body-grid">
          <h2 className="t-item-h6">The challenge</h2>
          <p className="t-body case-body-copy">{project.challenge}</p>
        </div>

        <div className="case-body-grid">
          <h2 className="t-item-h6">Our approach</h2>
          <p className="t-body case-body-copy">{project.approach}</p>
        </div>

        <div className="case-body-grid">
          <h2 className="t-item-h6">What we delivered</h2>
          <div className="case-deliverables">
            {project.deliverables.map((item) => (
              <span key={item} className="case-chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="case-body-grid">
          <h2 className="t-item-h6">The result</h2>
          <p className="t-body case-body-copy">{project.result}</p>
        </div>

        <div style={{ padding: '64px 0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>[ Next project ]</p>
            <h3 className="t-card-h5">{nextProject.title}</h3>
          </div>
          <Link to={`/work/${nextProject.slug}`} className="dx-btn dx-btn--dark">
            <span>View case study</span>
            <span className="dx-btn__icon">
              <span className="dx-btn__arrow">
                <ArrowDownRightIcon size={13} />
              </span>
            </span>
          </Link>
        </div>
      </section>

      <FinalCTA line1="Got a brand" line2="like this?" ctaLabel="Start a project" />
    </main>
  );
};
