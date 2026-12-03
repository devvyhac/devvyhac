import React from 'react';
import { devvyhacPersonalInfo } from '../data/devvyhacPortfolioData';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import './DevvyhacHero.css';

const portraitIcons = [
  { id: 'go', label: 'Go', floatClass: 'animate-float' },
  { id: 'csharp', label: 'C#', floatClass: 'animate-float-delayed' },
  { id: 'docker', label: 'Docker', floatClass: 'animate-float-reverse' },
  { id: 'python', label: 'Python', floatClass: 'animate-float-delayed' },
];

const hoverSpring = { stiffness: 185, damping: 19 };

function PortraitTechIcon({ id, label, floatClass }) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, hoverSpring);
  const y = useSpring(0, hoverSpring);
  const rotate = useSpring(0, hoverSpring);
  const scale = useSpring(1, hoverSpring);

  const followPointer = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    x.set(horizontal * 18);
    y.set(vertical * 14 - 4);
    rotate.set(horizontal * 14);
    scale.set(1.13);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    rotate.set(0);
    scale.set(1);
  };

  return (
    <div
      className={`ds-portrait-icon ds-portrait-icon--${id}`}
      onPointerMove={followPointer}
      onPointerLeave={reset}
    >
      <div className={`ds-portrait-icon-float ${floatClass}`}>
        <motion.img src={`/assets/hero-${id}.svg`} alt={label} style={{ x, y, rotate, scale }} draggable={false} />
      </div>
    </div>
  );
}

export default function DevvyhacHero({ onOpenContact }) {
  return (
    <section className="ds-hero-section" id="hero">
      <div className="ds-container ds-hero-container">
        {/* Left Column: Headline, Bio, CTA & Stats */}
        <div className="ds-hero-left">
          {/* Badge */}
          <div className="ds-hero-badge">
            <span>{devvyhacPersonalInfo.role}</span>
          </div>

          {/* Main Headline */}
          <h1 className="ds-hero-headline">
            Got an idea?
            <br />
            Let’s make it real.
          </h1>

          {/* Description */}
          <p className="ds-hero-desc">
            I design and build software that solves real problems,
            <br />
            and I love what I do.
          </p>

          {/* CTA Link */}
          <div className="ds-hero-cta">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onOpenContact();
              }}
              className="ds-hero-chat-link"
            >
              {devvyhacPersonalInfo.ctaText}
            </a>
          </div>

          {/* Bottom Stats Row */}
          <div className="ds-hero-stats-row">
            {devvyhacPersonalInfo.stats.map((stat, idx) => (
              <div key={idx} className="ds-stat-item">
                <span className="ds-stat-num">{stat.value}</span>
                <div className="ds-stat-text">
                  {stat.lines.map((line, lIdx) => (
                    <span key={lIdx} className="ds-stat-line">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Hero Visual, Dark concentric backdrop, Hooded Figure & Floating 3D Badges */}
        <div className="ds-hero-right">
          <div className="ds-hero-visual-wrapper">
            {/* Background Dark Radial Backdrop */}
            <div className="ds-hero-circle-backdrop" />
            <div className="ds-hero-circle-backdrop-inner" />

            {/* Central Developer Portrait */}
            <div className="ds-hero-image-frame">
              <img
                src="/assets/abdulqudus-hero.jpg"
                alt={devvyhacPersonalInfo.name}
                className="ds-hero-portrait-img"
              />
              <div className="ds-hero-vignette" />
            </div>

            {portraitIcons.map((icon) => <PortraitTechIcon key={icon.id} {...icon} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
