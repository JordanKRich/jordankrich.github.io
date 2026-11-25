import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ResearchSection from './components/ResearchSection';
import ProjectsSection from './components/ProjectsSection';
import MethodologySection from './components/MethodologySection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [activeTrackId, setActiveTrackId] = useState('frontier-lab');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [lightboxFigure, setLightboxFigure] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash;
      if (h === '#resume') {
        setResumeOpen(true);
      } else if (h.startsWith('#research=')) {
        setActiveTrackId(h.replace('#research=', ''));
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setResumeOpen(false);
        setLightboxFigure(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectTrack = (id) => {
    setActiveTrackId(id);
  };

  return (
    <div className="min-h-screen bg-[#070B12] text-slate-100">
      <div className={resumeOpen ? 'no-print' : ''}>
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <ResearchSection
            activeTrackId={activeTrackId}
            onSelectTrack={handleSelectTrack}
            onOpenFigure={(fig) => setLightboxFigure(fig)}
          />
          <ProjectsSection />
          <MethodologySection />
          <ExperienceSection />
        </main>
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {lightboxFigure && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxFigure(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-[#0B111C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
              <p className="text-xs text-slate-300">{lightboxFigure.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxFigure(null)}
                aria-label="Close figure preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-white p-2">
              <img
                src={lightboxFigure.src}
                alt={lightboxFigure.caption}
                className="mx-auto max-w-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
