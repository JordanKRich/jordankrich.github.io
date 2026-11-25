import React from 'react';
import { Briefcase, GraduationCap, Wrench } from 'lucide-react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Briefcase className="h-3.5 w-3.5" />
              Industry Experience
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Production Software &amp; Data Engineering
            </h2>

            <div className="mt-6 space-y-5">
              {EXPERIENCE.map((job) => (
                <div
                  key={`${job.company}-${job.role}`}
                  className="rounded-2xl border border-slate-800 bg-[#0B111C]/90 p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white">{job.role}</h3>
                      <div className="text-sm font-medium text-cyan-300">{job.company}</div>
                    </div>
                    <span className="font-mono text-xs text-slate-400">{job.period}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Wrench className="h-3.5 w-3.5" />
                Technical Stack
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">Skills Matrix</h2>

              <div className="mt-5 grid gap-3">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.group}
                    className="rounded-xl border border-slate-800 bg-[#0B111C]/90 p-4"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {group.group}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-slate-800 bg-[#070B12] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <GraduationCap className="h-3.5 w-3.5" />
                Education
              </div>
              <div className="mt-3 space-y-3">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.school}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B111C]/90 px-4 py-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{edu.school}</div>
                      <div className="text-xs text-slate-400">{edu.degree}</div>
                    </div>
                    <span className="font-mono text-xs text-cyan-300">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
