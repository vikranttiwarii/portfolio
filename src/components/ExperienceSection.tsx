import React, { useState } from 'react';
import { Briefcase, Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);

  const activeExperience =
    EXPERIENCES.find((item) => item.id === activeId) ?? EXPERIENCES[0];

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Briefcase className="h-3.5 w-3.5" />
              Career Trajectory
            </span>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Interactive Experience Timeline
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Select any role along the timeline to inspect domain ownership, engineering impact, and
            production stack.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Timeline Selector List */}
          <div className="relative min-w-0 space-y-3 lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-6 hidden w-px bg-slate-200 sm:block dark:bg-slate-800"
            />

            {EXPERIENCES.map((exp, index) => {
              const isSelected = exp.id === activeExperience.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveId(exp.id)}
                  className={`relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-blue-500/70 bg-blue-50/70 shadow-md shadow-blue-500/10 dark:border-blue-500/60 dark:bg-blue-950/30'
                      : 'border-slate-200/80 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0d1628]/70 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-colors ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-500'
                        : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {index + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                          Current Role
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                      {exp.company}
                    </h3>

                    {exp.client && (
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {exp.client}
                      </p>
                    )}

                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span>{exp.role}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Experience Details Panel */}
          <div className="min-w-0 lg:col-span-7">
            <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1628]/90">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                    <Building2 className="h-3.5 w-3.5" />
                    {activeExperience.domain}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                    {activeExperience.role}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {activeExperience.company}
                    {activeExperience.client ? (
                      <span className="ml-2 font-medium text-emerald-600 dark:text-emerald-400">
                        ({activeExperience.client})
                      </span>
                    ) : null}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 text-xs text-slate-500 sm:items-end dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-700 dark:text-slate-200">
                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                    {activeExperience.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    {activeExperience.location}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeExperience.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Engineering Deliverables
                </h4>
                <ul className="mt-3 space-y-3">
                  {activeExperience.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeExperience.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
