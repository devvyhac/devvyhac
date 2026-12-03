import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  ArrowRight,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { AiBrand } from './AiLogo';
import ProjectCard from './ProjectCard';
import {
  devvyhacProjects,
  devvyhacServices,
  devvyhacNotes,
  devvyhacPersonalInfo,
} from '../data/devvyhacPortfolioData';
import './DevvyhacModals.css';

export default function DevvyhacModals({
  activeSection = 'services',
  searchOpen,
  onCloseSearch,
  drawerOpen,
  onCloseDrawer,
  contactOpen,
  onCloseContact,
  allProjectsOpen,
  onCloseAllProjects,
  onNavigate,
}) {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  const drawerNavLinks = [
    { id: 'specialties', label: 'Specialties' },
    { id: 'works', label: 'Works & Systems' },
    { id: 'cv', label: 'CV / Experience' },
    { id: 'awards', label: 'Feats & Achievements' },
    { id: 'notes', label: 'Blogs and Articles' },
    { id: 'contacts', label: 'Contacts' },
  ];

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Global ESC key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (searchOpen) onCloseSearch();
        if (drawerOpen) onCloseDrawer();
        if (contactOpen) onCloseContact();
        if (allProjectsOpen) onCloseAllProjects();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    searchOpen,
    drawerOpen,
    contactOpen,
    allProjectsOpen,
    onCloseSearch,
    onCloseDrawer,
    onCloseContact,
    onCloseAllProjects,
  ]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.email || !contactForm.message) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: '', email: '', message: '' });
      onCloseContact();
    }, 2500);
  };

  // Filtered search results
  const searchResults = searchQuery.trim()
    ? [
        ...devvyhacProjects
          .filter(
            (p) =>
              p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
              p.description.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((p) => ({ ...p, resultType: 'Project', target: 'works' })),
        ...devvyhacServices
          .filter(
            (s) =>
              s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              s.description.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((s) => ({ ...s, resultType: 'Specialty', target: 'specialties' })),
        ...devvyhacNotes
          .filter((n) => n.title.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((n) => ({ ...n, resultType: 'Article', target: 'notes' })),
      ]
    : [];

  return (
    <>
      {/* 1. SPOTLIGHT SEARCH MODAL */}
      {searchOpen && (
        <div className="ds-modal-backdrop" onClick={onCloseSearch}>
          <div className="ds-search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ds-search-header">
              <Search size={20} className="search-input-icon" />
              <input
                type="text"
                autoFocus
                placeholder="Search C#, Go, PostgreSQL, Webhooks, Docker, repos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ds-search-input"
              />
              <button
                type="button"
                onClick={onCloseSearch}
                className="ds-modal-close-btn"
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>

            <div className="ds-search-body">
              {searchQuery.trim() === '' ? (
                <div className="ds-search-quick-links">
                  <span className="search-quick-title">Quick Navigation</span>
                  <div className="quick-links-row">
                    {drawerNavLinks.map(
                      ({ id, label }) => (
                        <button
                          key={id}
                          type="button"
                          className="quick-link-chip"
                          onClick={() => {
                            onNavigate(id);
                            onCloseSearch();
                          }}
                        >
                          {label}
                        </button>
                      )
                    )}
                  </div>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="ds-search-results-list">
                  {searchResults.map((result) => {
                    const content = (
                      <>
                        <span className="result-type-badge">{result.resultType}</span>
                        <span className="result-title">{result.title}</span>
                        <ArrowRight size={14} className="result-arrow" aria-hidden="true" />
                      </>
                    );
                    const key = `${result.resultType}-${result.id}`;

                    return result.resultType === 'Project' ? (
                      <a key={key} className="ds-search-result-item" href={`/projects/${result.id}`}>
                        {content}
                      </a>
                    ) : (
                      <button
                        key={key}
                        type="button"
                        className="ds-search-result-item"
                        onClick={() => {
                          onNavigate(result.target);
                          onCloseSearch();
                        }}
                      >
                        {content}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="ds-search-empty">
                  No results found for &ldquo;{searchQuery}&rdquo;
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. NAVIGATION DRAWER OVERLAY */}
      <div
        className={`ds-modal-backdrop ds-drawer-backdrop ${drawerOpen ? 'ds-drawer-open' : ''}`}
        onClick={onCloseDrawer}
        aria-hidden={!drawerOpen}
      >
        <div className="ds-nav-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="ds-drawer-header">
            <div className="drawer-brand-wrap" onClick={onCloseDrawer}>
              <AiBrand iconSize={26} />
            </div>
            <button
              type="button"
              onClick={onCloseDrawer}
              className="circle-btn"
              aria-label="Close drawer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="ds-drawer-body">
            <nav className="drawer-nav-list">
              {drawerNavLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`drawer-nav-item ${isActive ? 'active-drawer-link' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                      onCloseDrawer();
                    }}
                  >
                    {isActive ? (
                      <span className="drawer-brackets">
                        &lt; <span className="drawer-active-text">{item.label}</span> &gt;
                      </span>
                    ) : (
                      item.label
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="drawer-bio-box">
              <p className="drawer-bio-quote">
                &ldquo;I’m a full stack engineer and AI engineer in training. I build web applications, APIs, and real-time systems with React, Go, C#/.NET, and Python.&rdquo;
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* 3. CONTACT / LET'S CHAT MODAL */}
      {contactOpen && (
        <div className="ds-modal-backdrop" onClick={onCloseContact}>
          <div className="ds-contact-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ds-modal-header">
              <div>
                <span className="modal-subtag">LET'S CHAT</span>
                <h3 className="modal-title">Get in Touch</h3>
              </div>
              <button
                type="button"
                onClick={onCloseContact}
                className="circle-btn"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {contactSuccess ? (
              <div className="modal-success-box">
                <CheckCircle2 size={48} className="modal-success-icon" />
                <h4>Message Received!</h4>
                <p>Thanks for reaching out. Abdulqudus will get back to you promptly.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="modal-form">
                <div className="modal-form-group">
                  <label htmlFor="modal-name">Name</label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                  />
                </div>

                <div className="modal-form-group">
                  <label htmlFor="modal-email">Email</label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="your.email@company.com"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                  />
                </div>

                <div className="modal-form-group">
                  <label htmlFor="modal-message">Project or Inquiry Details</label>
                  <textarea
                    id="modal-message"
                    rows={4}
                    required
                    placeholder="Describe your backend architecture, contract, or full-time opportunity..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                  />
                </div>

                <button type="submit" className="ds-modal-submit-btn">
                  <span>Send Message</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 4. ALL PROJECTS ARCHIVE MODAL */}
      {allProjectsOpen && (
        <div className="ds-modal-backdrop" onClick={onCloseAllProjects}>
          <div className="ds-archive-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ds-modal-header">
              <div>
                <span className="modal-subtag">ALL PROJECTS</span>
                <h3 className="modal-title">All Projects &amp; Systems</h3>
              </div>
              <button
                type="button"
                onClick={onCloseAllProjects}
                className="circle-btn"
                aria-label="Close archive modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="ds-works-grid ds-archive-grid">
              {devvyhacProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
