import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#work', label: 'Selected Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/90 bg-[#F6F7F9]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#overview"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#132938] hover:opacity-80 transition-opacity"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#132938] font-mono text-[11px] font-bold text-white">
            JR
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-[#132938] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PROFILE.githubReposUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Repositories"
            className="text-slate-500 hover:text-[#132938] transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="text-slate-500 hover:text-[#132938] transition-colors"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-[#132938] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3D52] transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-slate-700 hover:text-[#132938]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#132938] px-3 py-2 text-xs font-semibold text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </button>
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
