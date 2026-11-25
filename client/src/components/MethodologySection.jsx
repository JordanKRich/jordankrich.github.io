import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { METHODOLOGY_PILLARS } from '../data/portfolioData';

export default function MethodologySection() {
  return (
    <section id="methodology" className="border-b border-slate-800/80 bg-[#080D16] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Research &amp; Evaluation Discipline
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How Experiments, Evals, and Code Are Verified
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Engineering standards enforced across pretraining runs, custom GPU kernels, and automated software test suites.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5"
            >
              <div className="font-mono text-xs font-bold text-cyan-300">{pillar.code}</div>
              <h3 className="mt-2 text-base font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
