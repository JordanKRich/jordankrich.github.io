import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkSection from './components/WorkSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [activeArea, setActiveArea] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [lightboxFigure, setLightboxFigure] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#resume') {
        setResumeOpen(true);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxFigure) {
          setLightboxFigure(null);
        } else if (activeArea) {
          setActiveArea(null);
        } else {
          setResumeOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArea, lightboxFigure]);

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900">
      <div className={resumeOpen ? 'no-print' : ''}>
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <ExperienceSection />
          <WorkSection
            activeArea={activeArea}
            onOpenArea={(area) => setActiveArea(area)}
            onCloseArea={() => setActiveArea(null)}
            onOpenFigure={(fig) => setLightboxFigure(fig)}
          />
        </main>
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {lightboxFigure && (
        <div
          className="no-print fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxFigure(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#F6F7F9] px-4 py-2.5">
              <p className="text-xs font-medium text-slate-700">{lightboxFigure.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxFigure(null)}
                aria-label="Close figure preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-white p-3">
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
