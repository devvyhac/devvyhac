import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { devvyhacProjects } from '../data/devvyhacPortfolioData';
import ProjectCard from './ProjectCard';
import './DevvyhacWorks.css';

const projects = devvyhacProjects.filter((project) => project.featured);
const spring = { type: 'spring', stiffness: 310, damping: 31, mass: 0.85 };
const count = projects.length;
const wrap = (index) => ((index % count) + count) % count;
const shortestOffset = (offset) => wrap(offset + count / 2) - count / 2;

function ProjectSlide({ project, index, activeIndex, progress, reducedMotion, onSelect }) {
  const active = index === activeIndex;
  const offset = useTransform(progress, (value) => shortestOffset(index - value));
  const x = useTransform(offset, (value) => `${value * 65}%`);
  const y = useTransform(offset, (value) => reducedMotion ? 0 : Math.abs(value) * 12);
  const scale = useTransform(offset, (value) => reducedMotion ? 1 : 1 - Math.abs(value) * 0.085);
  const rotateY = useTransform(offset, (value) => reducedMotion ? 0 : -value * 8);
  const opacity = useTransform(offset, [-2, -1, 0, 1, 2], [0, 0.58, 1, 0.58, 0]);
  const zIndex = useTransform(offset, (value) => Math.round(100 - Math.abs(value) * 20));

  return (
    <motion.div
      className="ds-works-slide"
      data-active={active}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}`}
      aria-hidden={!active}
      style={{ x, y, scale, rotateY, opacity, zIndex, pointerEvents: active ? 'auto' : 'none' }}
    >
      <div className="ds-works-preview" inert={!active}>
        <span className="ds-works-app-icon" aria-hidden="true">{project.title.slice(0, 1)}</span>
        <ProjectCard project={project} />
      </div>
      {Math.abs(shortestOffset(index - activeIndex)) === 1 && (
        <button
          type="button"
          className="ds-works-peek"
          tabIndex={-1}
          aria-label={`Show ${project.title}`}
          onClick={() => onSelect(index)}
        />
      )}
    </motion.div>
  );
}

export default function DevvyhacWorks({ onOpenAllProjects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const target = useRef(0);
  const pan = useRef(null);
  const track = useRef(null);
  const dragged = useRef(false);

  useEffect(() => () => progress.stop(), [progress]);

  const settle = (index, velocity = 0) => {
    target.current = index;
    setActiveIndex(wrap(index));
    if (reducedMotion) progress.jump(index);
    else animate(progress, index, { ...spring, velocity });
  };

  const selectRelative = (step) => settle(target.current + step);
  const selectProject = (index) => settle(target.current + shortestOffset(index - target.current));

  const updatePan = (_, { offset }) => {
    if (!pan.current) {
      if (Math.abs(offset.x) <= Math.abs(offset.y)) return;
      const step = track.current.firstElementChild.offsetWidth * 0.65;
      progress.stop();
      pan.current = { origin: progress.get(), step };
      dragged.current = true;
    }
    if (!reducedMotion) {
      progress.set(pan.current.origin - offset.x / pan.current.step);
    }
  };

  const finishPan = (event, { offset, velocity }) => {
    if (!pan.current) return;
    const { origin, step } = pan.current;
    pan.current = null;
    const speed = Math.max(-5, Math.min(5, -velocity.x / step));
    const cancelled = event.type === 'pointercancel';
    const closest = Math.round(origin);
    const projected = Math.round(origin - offset.x / step + speed * 0.09);
    const destination = cancelled ? target.current : Math.max(closest - 1, Math.min(closest + 1, projected));
    settle(destination, cancelled ? 0 : speed);
  };

  const handleKeyDown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case 'ArrowLeft':
        selectRelative(-1);
        break;
      case 'ArrowRight':
        selectRelative(1);
        break;
      case 'Home':
        selectProject(0);
        break;
      case 'End':
        selectProject(count - 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    if (event.target.closest('.ds-works-slide')) {
      event.currentTarget.focus({ preventScroll: true });
    }
  };

  return (
    <section className="ds-section ds-works-section" id="works">
      <div className="ds-container">
        <div className="ds-works-header">
          <div>
            <h2>Latest Works</h2>
            <p>Backend systems, developer tools, and full-stack applications.</p>
          </div>
          <button type="button" className="ds-all-projects-link" onClick={onOpenAllProjects}>
            All projects
          </button>
        </div>

        <div
          className="ds-works-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <div className="ds-works-stage">
            <motion.div
              className="ds-works-track"
              ref={track}
              onPointerDownCapture={() => { dragged.current = false; }}
              onPan={updatePan}
              onPanEnd={finishPan}
              onClickCapture={(event) => {
                if (dragged.current && event.detail !== 0) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }}
              onDragStartCapture={(event) => event.preventDefault()}
            >
              {projects.map((project, index) => (
                <ProjectSlide
                  key={project.id}
                  project={project}
                  index={index}
                  activeIndex={activeIndex}
                  progress={progress}
                  reducedMotion={reducedMotion}
                  onSelect={selectProject}
                />
              ))}
            </motion.div>
          </div>

          <div className="ds-works-controls">
            <button type="button" className="ds-works-step" onClick={() => selectRelative(-1)} aria-label="Previous project">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <div className="ds-works-pagination" role="group" aria-label="Choose a project">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  aria-label={project.title}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  onClick={() => selectProject(index)}
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ width: index === activeIndex ? 24 : 7 }}
                    transition={reducedMotion ? { duration: 0 } : spring}
                  />
                </button>
              ))}
            </div>
            <button type="button" className="ds-works-step" onClick={() => selectRelative(1)} aria-label="Next project">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="ds-works-announcement" role="status">
            {projects[activeIndex].title}, project {activeIndex + 1} of {count}
          </p>
        </div>
      </div>
    </section>
  );
}
