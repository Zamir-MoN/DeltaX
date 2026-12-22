import React from 'react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../data/siteData';

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, className = '' }) => {
  return (
    <Link
      to={`/work/${project.slug}`}
      className={`project-card project-card--${project.layout} ${className}`}
    >
      <img
        src={project.image}
        alt={project.alt}
        className="project-card__img"
        loading="lazy"
        decoding="async"
      />
      <div className="project-card__scrim" />

      <div className="project-card__top">
        <span className="project-card__pill project-card__pill--cat">{project.categories}</span>
        <span className="project-card__pill project-card__pill--year">{project.year}</span>
      </div>

      <div className="project-card__bottom">
        <span className="project-card__client">{project.client}</span>
        <h3 className="t-card-h5 project-card__title">{project.title}</h3>
      </div>
    </Link>
  );
};
