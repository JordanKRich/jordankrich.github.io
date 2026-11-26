import React from 'react';
import { ArrowDownRight, FileText, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function HeroSection({ onOpenResume }) {
  return (
    <section id="overview" className="bg-[#132938] text-white border-b border-slate-900/15">
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest text-teal-200/90">
              <span>{PROFILE.tagline}</span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300 normal-case tracking-normal">
                <MapPin className="h-3 w-3 text-teal-300" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-serif-display mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200/90">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[#132938] hover:bg-slate-100 transition-colors"
              >
                Selected Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-teal-200" />
                View Resume
              </button>
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-end">
            <div className="w-56 sm:w-64">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl">
                <img
                  src={PROFILE.portrait}
                  alt="Jordan Richardson portrait"
                  className="aspect-square w-full object-cover object-[64%_18%]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold text-white">{PROFILE.name}</span>
                <span className="font-mono text-[11px] text-teal-200/90">Applied AI &amp; Systems</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
