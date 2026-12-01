/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Project } from './types/portfolio';
import { ActiveSection, SECTIONS_CONFIG, SECTIONS_LIST } from './data/sectionsData';
import { MacMenuBar } from './components/MacMenuBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EnfoqueSection } from './components/EnfoqueSection';
import { Projects } from './components/Projects';
import { ProfileView } from './components/ProfileView';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const secParam = params.get('sec') as ActiveSection;
      if (secParam && SECTIONS_LIST.includes(secParam)) {
        return secParam;
      }
    }
    return 'inicio';
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Sync section change with URL without refreshing
  const handleSelectSection = (section: ActiveSection) => {
    setActiveSection(section);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('sec', section);
      window.history.replaceState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // Dynamic document title for WCAG 2.4.2 (Page Titled)
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const sec = SECTIONS_CONFIG[activeSection];
      document.title = `${sec.index}. ${sec.title} — Mitsoto Arellano | Mac OS X Studio`;
    }
  }, [activeSection]);

  // Keyboard navigation: 0-4 or ArrowLeft/ArrowRight to switch sections
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when user is typing in form inputs or textareas
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (e.key === '0') {
        handleSelectSection('inicio');
      } else if (e.key === '1') {
        handleSelectSection('enfoque');
      } else if (e.key === '2') {
        handleSelectSection('casos');
      } else if (e.key === '3') {
        handleSelectSection('perfil');
      } else if (e.key === '4') {
        handleSelectSection('contacto');
      } else if (e.key === 'ArrowRight') {
        const current = SECTIONS_CONFIG[activeSection];
        handleSelectSection(current.nextId);
      } else if (e.key === 'ArrowLeft') {
        const current = SECTIONS_CONFIG[activeSection];
        handleSelectSection(current.prevId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection]);

  return (
    <div className="min-h-screen mac-desktop-bg text-zinc-900 font-sans selection:bg-[#007aff]/25 selection:text-[#0052b3] flex flex-col relative overflow-x-hidden">
      
      {/* WCAG 2.4.1 Skip to main content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-9 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#007aff] focus:text-white focus:font-sans focus:text-xs focus:font-bold focus:shadow-xl focus:border focus:border-white focus:rounded-md focus:outline-none"
      >
        Saltar al contenido principal
      </a>

      {/* WCAG 4.1.3 Live Region for Section Announcements */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        Sección activa: {SECTIONS_CONFIG[activeSection].index}. {SECTIONS_CONFIG[activeSection].title}
      </div>

      {/* Top Vintage Mac OS X Menu Bar */}
      <MacMenuBar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Desktop Workspace: Floating Mac OS X Window */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-2 sm:px-4 md:px-6 pt-10 pb-10 sm:pb-12 flex flex-col justify-start">
        
        <div className="w-full rounded-xl mac-window-shadow bg-[#fbfbfb] overflow-hidden border border-white/60 flex flex-col my-auto animate-in fade-in zoom-in-98 duration-200">
          
          {/* Mac OS X Window Titlebar & Toolbar */}
          <Navbar
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            onOpenResume={() => setIsResumeOpen(true)}
          />

          {/* Clean Window Content View */}
          <main id="main-content" tabIndex={-1} className="flex-1 bg-[#fbfbfb] focus:outline-none">
            
            {/* VIEW 00: INICIO */}
            {activeSection === 'inicio' && (
              <div className="animate-in fade-in duration-150">
                <Hero
                  onOpenResume={() => setIsResumeOpen(true)}
                  onSelectSection={handleSelectSection}
                />
              </div>
            )}

            {/* VIEW 01: ENFOQUE */}
            {activeSection === 'enfoque' && (
              <div className="animate-in fade-in duration-150">
                <EnfoqueSection onSelectSection={handleSelectSection} />
              </div>
            )}

            {/* VIEW 02: CASOS */}
            {activeSection === 'casos' && (
              <div className="animate-in fade-in duration-150">
                <Projects onSelectProject={(project) => setSelectedProject(project)} />
              </div>
            )}

            {/* VIEW 03: PERFIL */}
            {activeSection === 'perfil' && (
              <div className="animate-in fade-in duration-150">
                <ProfileView
                  onOpenResume={() => setIsResumeOpen(true)}
                  onSelectSection={handleSelectSection}
                />
              </div>
            )}

            {/* VIEW 04: CONTACTO */}
            {activeSection === 'contacto' && (
              <div className="animate-in fade-in duration-150">
                <Contact />
              </div>
            )}

          </main>

          {/* Mac OS X Window Status Footer */}
          <Footer
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            onOpenResume={() => setIsResumeOpen(true)}
          />

        </div>

      </div>

      {/* Detail Modals as Mac OS X Sheets */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectSection={handleSelectSection}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
