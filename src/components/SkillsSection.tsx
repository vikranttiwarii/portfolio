import React from 'react';
import {
  Activity,
  Cloud,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { SkillCategory } from '../types/portfolio';

const ICON_MAP: Record<SkillCategory['iconName'], React.ReactNode> = {
  layout: <Layout className="h-5 w-5" />,
  server: <Server className="h-5 w-5" />,
  database: <Database className="h-5 w-5" />,
  cloud: <Cloud className="h-5 w-5" />,
  activity: <Activity className="h-5 w-5" />,
  sparkles: <Sparkles className="h-5 w-5" />,
};

const ACCENT_MAP: Record<
  SkillCategory['accentColor'],
  { iconBg: string; badge: string; borderHover: string }
> = {
  blue: {
    iconBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    badge: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    borderHover: 'hover:border-blue-500/40',
  },
  emerald: {
    iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    badge: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    borderHover: 'hover:border-emerald-500/40',
  },
  cyan: {
    iconBg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    badge: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    borderHover: 'hover:border-cyan-500/40',
  },
  indigo: {
    iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    badge: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
    borderHover: 'hover:border-indigo-500/40',
  },
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Wrench className="h-3.5 w-3.5" />
              Technical Stack
            </span>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Categorized Technical Skills
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Production-proven across full-stack TypeScript web apps, distributed event-driven
            backends, AWS cloud deployments, and agentic AI workflows.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const accent = ACCENT_MAP[category.accentColor];
            return (
              <div
                key={category.id}
                className={`rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all ${accent.borderHover} dark:border-slate-800 dark:bg-[#0d1628]/90`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBg}`}
                  >
                    {ICON_MAP[category.iconName]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                        skill.level === 'Core'
                          ? accent.badge
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300'
                      }`}
                    >
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
