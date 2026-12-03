import React from 'react';
import { AiBrand } from './AiLogo';
import { devvyhacPersonalInfo } from '../data/devvyhacPortfolioData';
import './DevvyhacFooter.css';

export default function DevvyhacFooter() {
  const { name, socials } = devvyhacPersonalInfo;

  return (
    <footer className="ds-footer">
      <div className="ds-container ds-footer-container">
        <div>
          <a href="#hero" className="ds-brand-link" aria-label="Back to top">
            <AiBrand iconSize={26} />
          </a>
          <p className="footer-copyright">© {new Date().getFullYear()} {name}</p>
        </div>
        <nav className="ds-footer-links" aria-label="Footer">
          <a href="#works">Work</a>
          <a href="#cv">Experience</a>
          <a href="#notes">Blog</a>
          <a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${socials.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
