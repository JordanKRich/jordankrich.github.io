import React from 'react';
import { ArrowUpRight, CheckCircle2, Expand, X } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolioData';

export default function WorkSection({ activeArea, onOpenArea, onCloseArea, onOpenFigure }) {
  return (
    <section id="project" className="bg-[#F6F7F9] border-b border-slate-200 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="border-b border-slate-200 pb-6">
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1B5E7A]">
            Featured Project
          </div>
          <h2 className="font-serif-display mt-1.5 text-3xl font-medium tracking-tight text-[#132938]">
            Independent AI Work
          </h2>
        </div>

        <article className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[#1B5E7A]">
                {FEATURED_PROJECT.tag}
              </div>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                {FEATURED_PROJECT.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {FEATURED_PROJECT.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-200 bg-[#F6F7F9] px-2 py-0.5 font-mono text-[11px] text-slate-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {FEATURED_PROJECT.summary}
              </p>

              <div className="mt-4 border-l-2 border-[#1B5E7A] bg-[#F6F7F9] py-2.5 pl-4 pr-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <span className="font-semibold text-[#132938]">Highlights: </span>
                {FEATURED_PROJECT.keyTakeaway}
              </div>

              <button
                type="button"
                onClick={() => onOpenArea(FEATURED_PROJECT)}
                className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#132938] hover:border-[#132938] hover:bg-[#F6F7F9] transition-colors cursor-pointer"
              >
                View benchmark details &amp; charts
                <ArrowUpRight className="h-3.5 w-3.5 text-[#1B5E7A]" />
              </button>
            </div>
          </div>
        </article>
      </div>

      {activeArea && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeArea.title}
          onClick={onCloseArea}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#F6F7F9] px-6 py-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1B5E7A]">
                  {activeArea.tag}
                </span>
                <h3 className="mt-1 text-xl font-bold text-[#132938]">{activeArea.title}</h3>
              </div>
              <button
                type="button"
                onClick={onCloseArea}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-5">
              <p className="text-sm leading-relaxed text-slate-700">{activeArea.details.overview}</p>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Details &amp; Benchmark Results
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeArea.details.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E7A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeArea.details.figures.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Supporting Figures (Click to Zoom)
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {activeArea.details.figures.map((fig) => (
                      <button
                        key={fig.caption}
                        type="button"
                        onClick={() => onOpenFigure(fig)}
                        className="group overflow-hidden rounded-lg border border-slate-200 bg-white text-left hover:border-[#1B5E7A] transition-colors cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-white border-b border-slate-100 p-1">
                          <img
                            src={fig.src}
                            alt={fig.caption}
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded bg-[#132938]/85 px-2 py-1 text-[11px] font-medium text-white">
                            <Expand className="h-3 w-3" />
                            Zoom
                          </span>
                        </div>
                        <div className="p-2.5 text-[11px] leading-snug text-slate-600">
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
