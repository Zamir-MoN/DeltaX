import React from 'react';
import { PROJECTS } from '../data/siteData';
import { ProjectCard } from '../components/ProjectCard';
import { FinalCTA } from '../components/FinalCTA';
import ScrollStartReveal from '../components/ScrollStartReveal';
import SubpageHero from '../components/SubpageHero';
import '../components/FeaturedWork.css';
import './SubPages.css';

export const WorkPage: React.FC = () => {
  return (
    <main>
      <SubpageHero
        eyebrow="[ Selected work — 2024/26 ]"
        title="Work"
        description="Identity systems, launches and motion-first websites for founders who refuse to blend in."
        meta={['Brand', 'Web', 'Motion']}
        scrollLabel="(Scroll ↓)"
        scrollTargetId="work-content"
      />

      <ScrollStartReveal
        id="work-content"
        className="featured-work__grid"
        style={{ marginTop: 8, marginBottom: 48 }}
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ScrollStartReveal>

      <FinalCTA />
    </main>
  );
};
