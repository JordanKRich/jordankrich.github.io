import React from 'react';
import { ArrowUpRight, CheckCircle2, Expand, X } from 'lucide-react';
import { ADDITIONAL_PROJECTS, WORK_AREAS } from '../data/portfolioData';

export default function WorkSection({ activeArea, onOpenArea, onCloseArea, onOpenFigure }) {
  return (
    <section id="work" className="border-b border-slate-800/80 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Selected Work
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Core Focus Areas
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            High-level view of my work across ML research, GPU kernels, multimodal evaluation, and shipped software. Open any card for technical details and figures.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {WORK_AREAS.map((area) => (
            <article
              key={area.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111C]/90 p-6 hover:border-slate-700 transition-colors"
            >
              <div>
                <span className="inline-block rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-200">
                  {area.tag}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">{area.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{area.summary}</p>
                <p className="mt-3 rounded-xl border border-slate-800 bg-[#070B12]/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
                  <span className="font-semibold text-emerald-300">Outcome: </span>
                  {area.keyTakeaway}
                </p>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap gap-1.5">
                  {area.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#070B12] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenArea(area)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  View technical details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800/80 bg-[#0B111C]/60 p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Earlier &amp; Supporting Projects
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ADDITIONAL_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-800/80 bg-[#070B12]/90 p-3.5"
              >
                <div className="text-xs font-semibold text-white">{item.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeArea && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeArea.title}
          onClick={onCloseArea}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0B111C] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-6 py-4">
              <div>
                <span className="font-mono text-xs text-cyan-300">{activeArea.tag}</span>
                <h3 className="mt-1 text-xl font-bold text-white">{activeArea.title}</h3>
              </div>
              <button
                type="button"
                onClick={onCloseArea}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-5">
              <p className="text-sm leading-relaxed text-slate-300">{activeArea.details.overview}</p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Key Details &amp; Results
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeArea.details.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeArea.details.figures.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Supporting Figures (Click to Zoom)
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {activeArea.details.figures.map((fig) => (
                      <button
                        key={fig.caption}
                        type="button"
                        onClick={() => onOpenFigure(fig)}
                        className="group overflow-hidden rounded-xl border border-slate-800 bg-[#070B12] text-left hover:border-cyan-500/50 transition-colors cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-white">
                          <img
                            src={fig.src}
                            alt={fig.caption}
                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
                            <Expand className="h-3 w-3" />
                            Zoom
                          </span>
                        </div>
                        <div className="p-2.5 text-[11px] leading-snug text-slate-300">
                          {fig.caption}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
