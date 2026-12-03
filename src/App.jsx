import React, { useState, useEffect, useRef } from 'react';
import DevvyhacNavbar from './components/DevvyhacNavbar';
import DevvyhacHero from './components/DevvyhacHero';
import DevvyhacServicesIntro, { TechnologyGrid } from './components/DevvyhacServicesIntro';
import DevvyhacWorks from './components/DevvyhacWorks';
import DevvyhacCvSection from './components/DevvyhacCvSection';
import { Achievements } from './components/DevvyhacTestimonials';
// import DevvyhacTestimonials from './components/DevvyhacTestimonials';
import DevvyhacNotesContacts from './components/DevvyhacNotesContacts';
import DevvyhacFooter from './components/DevvyhacFooter';
import DevvyhacModals from './components/DevvyhacModals';

export default function App() {
  const [activeSection, setActiveSection] = useState('specialties');
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [allProjectsOpen, setAllProjectsOpen] = useState(false);

  const isNavigatingRef = useRef(false);
  const navigateTimeoutRef = useRef(null);

  // Smooth scroll handler that updates URL hash and immediately locks & syncs active state
  const handleNavigate = (sectionId, updateHistory = true) => {
    const targetSection =
      sectionId === 'hero' || sectionId === 'services' ? 'specialties' : sectionId;
    setActiveSection(targetSection);

    // Reflect section in the browser search/address bar
    if (updateHistory) {
      const newHash =
        sectionId === 'hero' ? '#hero' : `#${targetSection}`;
      if (window.location.hash !== newHash) {
        window.history.pushState(null, '', newHash);
      }
    }

    // Lock ScrollSpy while smooth scrolling so intermediate sections don't override
    isNavigatingRef.current = true;
    if (navigateTimeoutRef.current) clearTimeout(navigateTimeoutRef.current);
    navigateTimeoutRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 900);

    const el = document.getElementById(targetSection === 'specialties' && sectionId === 'hero' ? 'hero' : targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Sync initial URL hash on page load and support browser Back/Forward navigation
  useEffect(() => {
    const rawHash = window.location.hash.replace('#', '');
    const initialHash = rawHash === 'services' ? 'specialties' : rawHash;
    if (initialHash && document.getElementById(initialHash)) {
      handleNavigate(initialHash, false);
    }

    const handleHashChange = () => {
      const raw = window.location.hash.replace('#', '') || 'hero';
      const hash = raw === 'services' ? 'specialties' : raw;
      handleNavigate(hash, false);
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K for search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Precise Bounding-Box ScrollSpy tracking visible section in real-time and syncing address bar
  useEffect(() => {
    const sectionIds = [
      'hero',
      'specialties',
      'works',
      'cv',
      'awards',
      'notes',
      'contacts',
    ];

    let ticking = false;

    const handleScroll = () => {
      // If user clicked a navigation link, ignore scroll events until smooth scroll settles
      if (isNavigatingRef.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const focusPoint = window.innerHeight * 0.38;
          const isNearBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 70;

          if (isNearBottom) {
            setActiveSection('contacts');
            if (window.location.hash !== '#contacts') {
              window.history.replaceState(null, '', '#contacts');
            }
            ticking = false;
            return;
          }

          for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (el) {
              const rect = el.getBoundingClientRect();
              // A section is active if the focus line (38% from top) is between its top and bottom bounds
              if (rect.top <= focusPoint && rect.bottom > focusPoint) {
                const target = id === 'hero' ? 'specialties' : id;
                setActiveSection(target);
                if (window.location.hash !== `#${id}`) {
                  window.history.replaceState(null, '', `#${id}`);
                }
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (navigateTimeoutRef.current) clearTimeout(navigateTimeoutRef.current);
    };
  }, []);

  return (
    <div className="ds-portfolio-app">
      {/* Top Fixed Navbar */}
      <DevvyhacNavbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
        drawerOpen={drawerOpen}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <DevvyhacHero onOpenContact={() => setContactOpen(true)} />

        {/* 2. Introduce & 3 Specialties Cards + Logos Banner */}
        <DevvyhacServicesIntro
          onSelectProjects={() => handleNavigate('works')}
        />

        <DevvyhacWorks onOpenAllProjects={() => setAllProjectsOpen(true)} />

        {/* 4. Interactive CV & Experience Ledger */}
        <DevvyhacCvSection onOpenCvModal={() => setContactOpen(true)} />

        <TechnologyGrid />
        {/* <DevvyhacTestimonials /> */}
        <Achievements />

        {/* 6. Notes & Contacts Section */}
        <DevvyhacNotesContacts onOpenContact={() => setContactOpen(true)} />
      </main>

      {/* Footer */}
      <DevvyhacFooter />

      {/* Modals & Overlays */}
      <DevvyhacModals
        activeSection={activeSection}
        searchOpen={searchOpen}
        onCloseSearch={() => setSearchOpen(false)}
        drawerOpen={drawerOpen}
        onCloseDrawer={() => setDrawerOpen(false)}
        contactOpen={contactOpen}
        onCloseContact={() => setContactOpen(false)}
        allProjectsOpen={allProjectsOpen}
        onCloseAllProjects={() => setAllProjectsOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
