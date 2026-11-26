import React, { useState } from 'react';
import { Check, Copy, FileText, Mail, MapPin, Phone } from 'lucide-react';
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
    <footer id="contact" className="bg-[#132938] text-white py-14">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-200">
              Contact
            </div>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-white">
              Get in touch
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
              Open to AI Research Engineer, ML Systems, and Software Engineering opportunities.
            </p>
          </div>

          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-white hover:text-teal-200 truncate"
              >
                <Mail className="h-4 w-4 shrink-0 text-teal-200" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-slate-100 hover:bg-white/20 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 px-1">
              <a
                href="tel:+15029364548"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-teal-200/80" />
                {PROFILE.phone}
              </a>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-teal-200/80" />
                {PROFILE.location}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#132938] hover:bg-slate-100 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <div>© {new Date().getFullYear()} {PROFILE.name}</div>
          <div className="font-mono">jordankrich.github.io</div>
        </div>
      </div>
    </footer>
  );
}
