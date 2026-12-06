import React from 'react';
import { EDUCATION, EXPERIENCES, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

export const PrintableResume: React.FC = () => {
  return (
    <div className="hidden bg-white p-4 text-slate-900 print:block">
      <header className="border-b-2 border-slate-800 pb-3">
        <h1 className="text-2xl font-bold tracking-tight">{PROFILE.name}</h1>
        <p className="text-sm font-semibold text-blue-800">
          {PROFILE.title} | {PROFILE.experienceBadge}
        </p>
        <p className="mt-1 text-xs text-slate-700">
          {PROFILE.email} | {PROFILE.phone} | {PROFILE.location} | {PROFILE.linkedinHandle} |{' '}
          {PROFILE.githubHandle}
        </p>
        <p className="mt-1.5 inline-block rounded border border-blue-800 px-2 py-0.5 text-[11px] font-semibold text-blue-900">
          {PROFILE.availabilityBadge}
        </p>
      </header>

      <section className="mt-3">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-blue-900">
          Professional Summary
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-800">{PROFILE.summary}</p>
      </section>

      <section className="mt-3">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-blue-900">
          Work Experience
        </h2>
        <div className="mt-1.5 space-y-2.5">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between text-xs font-bold">
                <span>
                  {exp.company} {exp.client ? `(${exp.client})` : ''} — {exp.role}
                </span>
                <span>
                  {exp.location} | {exp.period}
                </span>
              </div>
              <ul className="mt-0.5 list-disc pl-4 text-[11px] leading-snug text-slate-800">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-3">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-blue-900">
          Key Projects
        </h2>
        <div className="mt-1 space-y-1">
          {PROJECTS.slice(0, 3).map((proj) => (
            <p key={proj.id} className="text-[11px] leading-snug text-slate-800">
              <strong className="font-semibold">
                {proj.title} ({proj.subtitle}):
              </strong>{' '}
              {proj.summary}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-3">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-blue-900">
          Education
        </h2>
        <div className="mt-1 flex justify-between text-xs">
          <span>
            <strong>{EDUCATION.institution}</strong> — {EDUCATION.degree}
          </span>
          <span>
            {EDUCATION.period} | CGPA: {EDUCATION.cgpa}
          </span>
        </div>
      </section>

      <section className="mt-3">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-blue-900">
          Technical Skills
        </h2>
        <div className="mt-1 space-y-0.5 text-[11px] text-slate-800">
          {SKILL_CATEGORIES.map((cat) => (
            <p key={cat.id}>
              <strong className="font-semibold">{cat.title}:</strong>{' '}
              {cat.skills.map((s) => s.name).join(', ')}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};
