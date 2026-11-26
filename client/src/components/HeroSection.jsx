import React from 'react';
import { ArrowRight, FileText, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon } from './SocialIcons';

export default function HeroSection({ onOpenResume }) {
  return (
    <section id="overview" className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
              <span>{PROFILE.tagline}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {PROFILE.headline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              {PROFILE.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 transition-colors"
              >
                Selected Work
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-slate-600 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-cyan-300" />
                Resume
              </button>
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0B111C] p-3 shadow-2xl shadow-black/50">
              <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-black">
                <img
                  src={PROFILE.portrait}
                  alt="Jordan Richardson portrait"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">{PROFILE.name}</div>
                  <div className="text-xs text-slate-400">{PROFILE.location}</div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                  <Terminal className="h-3 w-3" />
                  Dual 5060 Ti Lab
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
