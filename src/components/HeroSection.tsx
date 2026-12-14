import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onDownloadResume }) => {
  return (
    <section
      id="top"
      className="relative scroll-mt-20 overflow-x-clip border-b border-slate-200/80 bg-tech-grid dark:border-slate-800/80 print:hidden"
    >
      {/* Ambient radial highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/15 via-cyan-400/10 to-emerald-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-8 pb-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-7">
            {/* Availability Badge */}
            <div className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 sm:mb-6 sm:rounded-full dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>{PROFILE.availabilityBadge}</span>
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2.5 text-sm font-medium text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
                <Sparkles className="h-3 w-3" />
                {PROFILE.experienceBadge}
              </span>
              <span className="inline-flex items-center gap-1 text-xs">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {PROFILE.name}
            </h1>
            <p className="mt-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-xl font-bold text-transparent sm:text-2xl dark:from-blue-400 dark:via-cyan-300 dark:to-emerald-400">
              {PROFILE.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.summary}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-blue-400 dark:hover:text-blue-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
            </div>

            {/* Direct Recruiter Contact Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                {PROFILE.githubHandle}
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                {PROFILE.linkedinHandle}
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>

              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <Phone className="h-3.5 w-3.5" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* Right Column: Engineering Profile Spec Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xl shadow-slate-900/5 backdrop-blur-sm sm:p-5 dark:border-slate-800 dark:bg-[#0d1628]/90 dark:shadow-black/40">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3.5 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                    engineer-profile.ts
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-600 dark:text-blue-400">
                  <Cpu className="h-3 w-3" />
                  Production Ready
                </span>
              </div>

              <pre className="mt-4 max-w-full overflow-x-auto font-mono text-[11px] leading-6 whitespace-pre-wrap break-words text-slate-700 sm:text-xs sm:whitespace-pre dark:text-slate-300">
                <code>
                  <span className="text-blue-600 dark:text-blue-400">const</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">vikrant</span> = {'{\n'}
                  {'  '}role:{' '}
                  <span className="text-amber-600 dark:text-amber-300">
                    "Full Stack Developer"
                  </span>
                  ,{'\n'}
                  {'  '}experience:{' '}
                  <span className="text-cyan-600 dark:text-cyan-400">"4+ Years"</span>,{'\n'}
                  {'  '}frontend: [
                  <span className="text-amber-600 dark:text-amber-300">
                    "TypeScript", "React", "Angular", "Next.js"
                  </span>
                  ],{'\n'}
                  {'  '}backend: [
                  <span className="text-amber-600 dark:text-amber-300">
                    "Node.js", "NestJS", "GraphQL", "Python"
                  </span>
                  ],{'\n'}
                  {'  '}cloudAndEvents: [
                  <span className="text-amber-600 dark:text-amber-300">
                    "AWS", "Docker", "Kafka", "Redis"
                  </span>
                  ],{'\n'}
                  {'  '}aiEngineering: [
                  <span className="text-amber-600 dark:text-amber-300">
                    "OpenAI", "LangChain", "RAG", "Agentic AI"
                  </span>
                  ],{'\n'}
                  {'  '}availableFrom:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">"2027-01-01"</span>
                  {'\n}'};
                </code>
              </pre>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 min-[380px]:grid-cols-2 dark:border-slate-800">
                {PROFILE.coreMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span className="truncate">{metric.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
