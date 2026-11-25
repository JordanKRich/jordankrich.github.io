import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Layers, Search } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';

export default function ProjectsSection() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState('frontier-lab');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <section id="projects" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Layers className="h-3.5 w-3.5" />
              Complete Engineering Portfolio
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Selected Projects Across ML, CUDA, Full-Stack &amp; 3D
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by tech, model, or keyword..."
              aria-label="Filter projects"
              className="w-full rounded-xl border border-slate-800 bg-[#0B111C] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500/60 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-[#0B111C] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((project) => {
            const isOpen = expandedId === project.id;
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111C]/90 p-5 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{project.period}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-white">{project.title}</h3>
                  <div className="mt-1 font-mono text-xs font-medium text-emerald-300">
                    {project.metric}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-[#070B12] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-800/80 pt-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : project.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
                  >
                    {isOpen ? (
                      <>
                        Hide Technical Details <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Technical Details ({project.details.length}) <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                  {isOpen && (
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                      {project.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-xl border border-slate-800 bg-[#0B111C] p-8 text-center text-sm text-slate-400">
            No projects matched &ldquo;{query}&rdquo;. Clear the search filter to view all projects.
          </div>
        )}
      </div>
    </section>
  );
}
