import React, { useState } from 'react';
import { PROJECTS } from '../data/siteData';
import { ProjectCard } from '../components/ProjectCard';
import { FinalCTA } from '../components/FinalCTA';
import '../components/FeaturedWork.css';
import './SubPages.css';

const FILTERS = ['All', 'Identity', 'Strategy', 'Web', 'Motion', 'Product'];

export const WorkPage: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.toLowerCase().includes(filter.toLowerCase()));

  return (
    <main>
      <section className="subpage-hero">
        <div className="container">
          <p className="eyebrow subpage-hero__eyebrow">[ Selected archive — 2024/26 ]</p>
          <h1 className="t-studio-h1 subpage-hero__title">
            Work<span className="accent-dot">.</span>
          </h1>
          <p className="t-body subpage-hero__desc">
            Identity systems, launches and motion-first websites for founders who
            refuse to blend in.
          </p>

          <div className="filter-row" role="tablist" aria-label="Filter projects">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`filter-pill${filter === cat ? ' filter-pill--active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="featured-work__grid" style={{ marginBottom: 48 }}>
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <FinalCTA />
    </main>
  );
};
