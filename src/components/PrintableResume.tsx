import React from 'react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  RESUME_PROJECTS,
  RESUME_TECHNICAL_SKILLS,
} from '../data/portfolioData';

export const PrintableResume: React.FC = () => {
  return (
    <div className="hidden bg-white p-0 text-slate-900 print:block">
      <header className="border-l-4 border-blue-800 pl-3 pb-1.5">
        <h1 className="text-[26px] leading-tight font-bold tracking-tight text-blue-900 uppercase">
          {PROFILE.name}
        </h1>
        <p className="text-[13.5px] leading-snug font-semibold text-slate-900">
          {PROFILE.title} | {PROFILE.experienceBadge}
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] leading-snug text-slate-700">
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-slate-800 hover:underline"
          >
            {PROFILE.email}
          </a>
          <span aria-hidden="true">|</span>
          <a
            href={`tel:${PROFILE.phone}`}
            className="text-slate-800 hover:underline"
          >
            {PROFILE.phone}
          </a>
          <span aria-hidden="true">|</span>
          <span>{PROFILE.resumeLocation}</span>
          <span aria-hidden="true">|</span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-800 underline underline-offset-2"
          >
            {PROFILE.linkedinHandle}
          </a>
          <span aria-hidden="true">|</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-800 underline underline-offset-2"
          >
            {PROFILE.githubHandle}
          </a>
          <span aria-hidden="true">|</span>
          <a
            href={PROFILE.portfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-800 underline underline-offset-2"
          >
            {PROFILE.portfolioHandle}
          </a>
        </p>
        <p className="mt-1.5 inline-block rounded border border-blue-200 border-l-[3px] border-l-blue-800 bg-blue-50/70 px-2.5 py-0.5 text-[11.5px] font-semibold text-blue-900">
          {PROFILE.resumeAvailability}
        </p>
      </header>

      <section className="mt-2.5">
        <h2 className="border-b border-slate-300 border-l-[3px] border-l-blue-800 pb-0.5 pl-2 text-[13px] font-bold uppercase tracking-wider text-blue-900">
          Professional Summary
        </h2>
        <p className="mt-1 text-[11.5px] leading-[1.35] text-slate-800">
          {PROFILE.resumeSummary}
        </p>
      </section>

      <section className="mt-2.5">
        <h2 className="border-b border-slate-300 border-l-[3px] border-l-blue-800 pb-0.5 pl-2 text-[13px] font-bold uppercase tracking-wider text-blue-900">
          Work Experience
        </h2>
        <div className="mt-1.5 space-y-2">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between text-[12.5px] leading-snug font-bold">
                <span>
                  {exp.company} {exp.client ? `(${exp.client})` : ''}
                </span>
                <span>{exp.location}</span>
              </div>
              <div className="flex justify-between text-[11.5px] leading-snug">
                <span className="font-semibold text-blue-900">{exp.role}</span>
                <span className="italic text-slate-600">{exp.period}</span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.32] text-slate-800">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-2.5">
        <h2 className="border-b border-slate-300 border-l-[3px] border-l-blue-800 pb-0.5 pl-2 text-[13px] font-bold uppercase tracking-wider text-blue-900">
          Education
        </h2>
        <div className="mt-1 flex justify-between text-[12.5px] leading-snug font-bold">
          <span>{EDUCATION.institution}</span>
          <span className="text-[11.5px] font-normal italic text-slate-600">
            {EDUCATION.period}
          </span>
        </div>
        <div className="flex justify-between text-[11.5px] leading-snug">
          <span className="font-semibold text-blue-900">{EDUCATION.degree}</span>
          <span className="font-semibold text-blue-900">CGPA: {EDUCATION.cgpa}</span>
        </div>
      </section>

      <section className="mt-2.5">
        <h2 className="border-b border-slate-300 border-l-[3px] border-l-blue-800 pb-0.5 pl-2 text-[13px] font-bold uppercase tracking-wider text-blue-900">
          Key Projects
        </h2>
        <div className="mt-1 space-y-1">
          {RESUME_PROJECTS.map((proj) => (
            <p key={proj.title} className="text-[11.5px] leading-[1.32] text-slate-800">
              <strong className="font-semibold">{proj.title}:</strong> {proj.description}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-2.5">
        <h2 className="border-b border-slate-300 border-l-[3px] border-l-blue-800 pb-0.5 pl-2 text-[13px] font-bold uppercase tracking-wider text-blue-900">
          Technical Skills
        </h2>
        <div className="mt-1 space-y-0.5 text-[11.5px] leading-[1.32] text-slate-800">
          {RESUME_TECHNICAL_SKILLS.map((skill) => (
            <p key={skill.label}>
              <strong className="font-semibold">{skill.label}:</strong> {skill.items}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};
