import React from 'react';
import { ArrowRight, Cpu, FileText, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { GitHubIcon } from './SocialIcons';

const ACCENT_MAP = {
  cyan: 'border-cyan-500/25 bg-cyan-500/5 text-cyan-300',
  emerald: 'border-emerald-500/25 bg-emerald-500/5 text-emerald-300',
  amber: 'border-amber-500/25 bg-amber-500/5 text-amber-300',
  violet: 'border-violet-500/25 bg-violet-500/5 text-violet-300',
};

export default function HeroSection({ onOpenResume }) {
  return (
    <section id="overview" className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-200">
              <Cpu className="h-3.5 w-3.5 text-cyan-300" />
              <span>{PROFILE.tagline}</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 transition-colors"
              >
                Explore Research &amp; Kernels
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-slate-600 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-cyan-300" />
                View Updated Resume
              </button>
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub (@JordanKRich)
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-[#0B111C] p-3 shadow-2xl shadow-black/50">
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

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800/90 bg-[#0B111C]/90 p-4 backdrop-blur"
            >
              <div
                className={`inline-block rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${
                  ACCENT_MAP[item.accent]
                }`}
              >
                {item.label}
              </div>
              <div className="mt-2.5 text-2xl font-bold tracking-tight text-white">
                {item.value}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
