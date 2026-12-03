import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const projectUrl = `/projects/${project.id}`;

  return (
    <article className="project-card">
      <a className="project-card-cover" href={projectUrl} aria-label={`View ${project.title} case study`}>
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          loading="lazy"
          width="480"
          height="270"
        />
      </a>
      <div className="project-card-content">
        <p className="project-card-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-card-summary">{project.subtitle}</p>
        <ul className="project-card-tags" aria-label="Technologies">
          {project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="project-card-actions">
        <a href={projectUrl} aria-label={`${project.title} case study`}>
          Case study <ArrowRight size={14} aria-hidden="true" />
        </a>
        {project.liveDemo && (
          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`}>
            Live demo <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
