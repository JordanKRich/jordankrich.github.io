import React from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#F6F7F9] border-b border-slate-200 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1B5E7A]">
              Experience
            </div>
            <h2 className="font-serif-display mt-1.5 text-3xl font-medium tracking-tight text-[#132938]">
              Professional History
            </h2>

            <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
              {EXPERIENCE.map((job) => (
                <div key={`${job.company}-${job.role}`} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{job.role}</h3>
                      <div className="text-sm font-semibold text-[#1B5E7A]">{job.company}</div>
                    </div>
                    <span className="font-mono text-xs text-slate-500">{job.period}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B5E7A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <aside className="md:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-7">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1B5E7A]">
                  Technical Stack
                </div>
                <div className="mt-4 space-y-4">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.group}>
                      <div className="text-xs font-semibold text-slate-900">{group.group}</div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded border border-slate-200 bg-[#F6F7F9] px-2 py-0.5 font-mono text-[11px] text-slate-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1B5E7A]">
                  Education
                </div>
                <div className="mt-3 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.school}
                      className="flex items-baseline justify-between gap-2"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{edu.school}</div>
                        <div className="text-xs text-slate-600">{edu.degree}</div>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#1B5E7A]">{edu.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
