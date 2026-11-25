import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function ContactSection({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[#060910] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-800 bg-[#0B111C] p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Contact
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Open to AI Research Engineer, ML Systems &amp; Software Engineering Roles
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
                Interested in roles building model evaluations, training infrastructure, CUDA/inference kernels, and high-reliability AI systems.
              </p>
            </div>

            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#070B12] px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-100 hover:text-cyan-300 truncate"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 px-1">
                <a
                  href="tel:+15029364548"
                  className="inline-flex items-center gap-1.5 hover:text-slate-200"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-500" />
                  {PROFILE.phone}
                </a>
                <span>•</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {PROFILE.location}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={PROFILE.githubReposUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-slate-600 hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-slate-600 hover:text-white"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 cursor-pointer"
                >
                  Open Printable Resume
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <div>© {new Date().getFullYear()} {PROFILE.name}. Static React + Vite build hosted on GitHub Pages.</div>
          <div className="font-mono">jordankrich.github.io</div>
        </div>
      </div>
    </footer>
  );
}
