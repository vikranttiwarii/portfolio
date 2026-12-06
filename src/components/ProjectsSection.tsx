import React, { useState } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  Clock,
  FileCode2,
  FolderGit2,
  Layers,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

const PROJECT_ICON_MAP: Record<string, React.ReactNode> = {
  'ultra-intake': <FileCode2 className="h-5 w-5 text-blue-500" />,
  'hrms-attendance': <Clock className="h-5 w-5 text-emerald-500" />,
  'sunira-ddms': <ShoppingBag className="h-5 w-5 text-cyan-500" />,
  'agentic-rag-workflow': <BrainCircuit className="h-5 w-5 text-indigo-500" />,
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [initialTab, setInitialTab] = useState<'architecture' | 'interactive'>('architecture');

  const openProjectModal = (project: ProjectItem, tab: 'architecture' | 'interactive') => {
    setInitialTab(tab);
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-slate-200/80 bg-slate-100/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#050a14] print:hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              Featured Engineering Work
            </span>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Featured Projects &amp; System Architectures
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Click any project to inspect its end-to-end architecture flow—including a live{' '}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              PDF-to-JSON Mapper
            </span>{' '}
            for Ultra Intake.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 dark:border-slate-800 dark:bg-[#0d1628]/90 dark:hover:border-blue-500/50"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900">
                      {PROJECT_ICON_MAP[project.id] ?? <Layers className="h-5 w-5 text-blue-500" />}
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {project.domain}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    {project.period}
                  </span>
                </div>

                <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {project.subtitle} · {project.impactMetric}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => openProjectModal(project, 'architecture')}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-slate-800 dark:hover:bg-blue-600"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Architecture &amp; Flow
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.hasLiveMapper && (
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 'interactive')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:border-emerald-400/30 dark:text-emerald-300"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Live JSON Mapper
                    </button>
                  )}

                  {project.hasRuleSimulator && (
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 'interactive')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-3.5 py-2.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-500/20 dark:border-blue-400/30 dark:text-blue-300"
                    >
                      <Clock className="h-3.5 w-3.5" />
                      Rule Engine Demo
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          initialTab={initialTab}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
