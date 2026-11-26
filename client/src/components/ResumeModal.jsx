import React from 'react';
import { Printer, X } from 'lucide-react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS, UPDATED_RESUME } from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6 print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="Jordan Richardson Resume"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-300 bg-white text-slate-900 shadow-2xl print-only-resume"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between border-b border-slate-200 bg-[#F6F7F9] px-5 py-3">
          <div>
            <div className="text-sm font-bold text-[#132938]">Jordan Richardson — Resume</div>
            <div className="text-xs text-slate-500">
              Use Print / Save as PDF for clean 1-page export
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#132938] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3D52] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 print:overflow-visible print:p-0">
          <div className="border-b-2 border-[#132938] pb-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#132938]">
              {UPDATED_RESUME.header.name}
            </h2>
            <div className="mt-0.5 text-xs font-bold tracking-wide text-[#1B5E7A]">
              {UPDATED_RESUME.header.title}
            </div>
            <div className="mt-1 text-[11px] text-slate-600">{UPDATED_RESUME.header.meta}</div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-700">{UPDATED_RESUME.summary}</p>

          <div className="mt-4">
            <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#132938]">
              Selected AI &amp; ML Systems Work
            </h3>
            <div className="mt-2 space-y-2.5">
              {UPDATED_RESUME.researchHighlights.map((item) => (
                <div key={item.title}>
                  <div className="text-xs font-bold text-slate-900">{item.title}</div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-snug text-slate-700">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#132938]">
              Professional Experience
            </h3>
            <div className="mt-2 space-y-2.5">
              {EXPERIENCE.map((job) => (
                <div key={`${job.company}-${job.role}`}>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-bold text-slate-900">
                      {job.role} — <span className="font-semibold text-slate-700">{job.company}</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-600">{job.period}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-snug text-slate-700">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#132938]">
                Technical Skills
              </h3>
              <div className="mt-1.5 space-y-1 text-[11px] text-slate-700">
                {SKILL_GROUPS.map((g) => (
                  <div key={g.group}>
                    <span className="font-semibold text-slate-900">{g.group}: </span>
                    <span>{g.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#132938]">
                Education &amp; Additional Projects
              </h3>
              <div className="mt-1.5 space-y-1 text-[11px] text-slate-700">
                {EDUCATION.map((edu) => (
                  <div key={edu.school}>
                    <span className="font-semibold text-slate-900">{edu.school}</span> — {edu.degree} (
                    {edu.year})
                  </div>
                ))}
                <div className="pt-1">
                  <span className="font-semibold text-slate-900">Cloud Expedition (iOS): </span>
                  Unity 3D flight game shipped to TestFlight with automated UI &amp; physics audits.
                </div>
                <div>
                  <span className="font-semibold text-slate-900">AutoLead &amp; Local AI Workbench: </span>
                  Next.js 16 / Drizzle SaaS app; multi-GPU llama.cpp + diffusion + Kokoro/Coqui voice agent.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
