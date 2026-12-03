import React, { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { AiBrand } from './AiLogo';
import './ProjectPage.css';

export default function ProjectPage({ project }) {
  useEffect(() => {
    document.title = `${project?.title ?? 'Project not found'} | Devvyhac`;
  }, [project]);

  return (
    <>
      <header className="project-page-nav">
        <div className="ds-container">
          <a href="/" className="ds-brand-link" aria-label="Portfolio home"><AiBrand iconSize={28} /></a>
          <a href="/#works"><ArrowLeft size={15} aria-hidden="true" /> Back to works</a>
        </div>
      </header>
      <main className="ds-container project-page" id="main-content">
        {project ? (
          <article>
            <header className="project-page-intro">
              <p className="project-page-category">{project.category}</p>
              <h1>{project.title}</h1>
              <p className="project-page-subtitle">{project.subtitle}</p>
              <div className="project-page-links">
                {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={14} aria-hidden="true" /></a>}
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub repository <ExternalLink size={14} aria-hidden="true" /></a>}
              </div>
            </header>

            <div className="project-page-overview">
              <section aria-labelledby="project-overview">
                <h2 id="project-overview">Overview</h2>
                <p>{project.description}</p>
              </section>
              <section aria-labelledby="project-stack">
                <h2 id="project-stack">Technologies</h2>
                <ul className="project-page-tags">
                  {project.tags.map((tag) => <li key={tag} className="tech-pill">{tag}</li>)}
                </ul>
              </section>
            </div>

            <figure className="project-page-image">
              <img src={project.image} alt={project.imageAlt ?? `${project.title} preview`} />
            </figure>
            {project.detailScreenshot && (
              <figure className="project-page-image">
                <img src={project.detailScreenshot.image} alt={project.detailScreenshot.alt} loading="lazy" />
                <figcaption>{project.detailScreenshot.caption}</figcaption>
              </figure>
            )}

            <footer className="project-page-footer">
              <a href="/#contacts">Discuss this architecture</a>
            </footer>
          </article>
        ) : (
          <div className="project-page-intro">
            <h1>Project not found</h1>
            <p className="project-page-subtitle">Browse the portfolio to find the project you’re looking for.</p>
          </div>
        )}
      </main>
    </>
  );
}
