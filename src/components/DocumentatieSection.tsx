import React from 'react';
import { ArrowUpRight, FolderOpen, CalendarDays, Workflow, Server } from 'lucide-react';
import { documenten } from '../data/documentatie.ts';
import { Section, SectionHeader } from './ui.tsx';

/** Schets van een stroomschema. */
const SchemaSchets: React.FC = () => (
  <svg viewBox="0 0 240 130" className="w-full h-full" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="84" y="6" width="72" height="18" rx="9" className="text-cyan-600 dark:text-cyan-400" />
      <path d="M120 24v10" />
      <rect x="78" y="34" width="84" height="20" rx="3" />
      <path d="M120 54v8" />
      <path d="M120 62l22 13-22 13-22-13z" className="text-indigo-600 dark:text-indigo-400" />
      <path d="M142 75h24" />
      <rect x="166" y="66" width="60" height="18" rx="3" />
      <path d="M196 66V44h-34" strokeDasharray="4 3" />
      <path d="M120 88v12" />
      <rect x="84" y="100" width="72" height="18" rx="9" className="text-cyan-600 dark:text-cyan-400" />
      <path d="M14 44h40M14 75h40M14 109h40" strokeDasharray="2 4" opacity="0.5" />
    </g>
  </svg>
);

/** Schets van tablet → app → database op een server. */
const ServerSchets: React.FC = () => (
  <svg viewBox="0 0 240 130" className="w-full h-full" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="44" width="44" height="42" rx="6" />
      <path d="M26 79h12" />
      <rect x="82" y="10" width="148" height="110" rx="12" strokeDasharray="5 4" className="text-cyan-600 dark:text-cyan-400" />
      <rect x="98" y="50" width="52" height="30" rx="5" className="text-indigo-600 dark:text-indigo-400" />
      <ellipse cx="196" cy="34" rx="20" ry="6" />
      <path d="M176 34v20c0 3.3 9 6 20 6s20-2.7 20-6V34" />
      <rect x="176" y="86" width="40" height="24" rx="3" />
      <path d="M184 94h24M184 102h16" opacity="0.6" />
      <path d="M54 65h44" />
      <path d="M150 58l26-12" />
      <path d="M176 98l-26-14" strokeDasharray="4 3" />
    </g>
  </svg>
);

export const DocumentatieSection: React.FC = () => (
  <Section id="documentatie">
    <SectionHeader
      label="Documentatie"
      icon={FolderOpen}
      title="Uitleg bij mijn projecten"
      intro="Hoe iets werkt en wat de volgende stappen zijn, zodat ik en anderen het snel terugvinden."
    />

    <ul className="grid gap-6 md:grid-cols-2">
      {documenten.map((doc) => {
        const isServer = doc.id.includes('server');
        const Icon = isServer ? Server : Workflow;
        return (
          <li key={doc.id}>
            <a
              href={doc.href}
              id={`doc-card-${doc.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] shadow-sm shadow-slate-900/5 dark:shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-cyan-500/50 focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <div className="relative flex h-40 items-center justify-center border-b border-[rgb(var(--border))] bg-gradient-to-br from-cyan-500/[0.07] via-[rgb(var(--bg-deep))] to-indigo-500/[0.08] px-10 text-[rgb(var(--text-muted))]">
                <div className="w-full max-w-[240px] h-[130px]">{isServer ? <ServerSchets /> : <SchemaSchets />}</div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                    <Icon className="w-3 h-3" />
                    {doc.category}
                  </span>
                  <span className="text-xs text-[rgb(var(--text-muted))]">{doc.project}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[rgb(var(--text-primary))] group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                  {doc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-tertiary))]">{doc.summary}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Onderwerpen">
                  {doc.topics.map((topic) => (
                    <li
                      key={topic}
                      className="px-2 py-0.5 rounded-lg text-[11px] text-[rgb(var(--text-tertiary))] border border-[rgb(var(--border))] bg-[rgb(var(--bg))]"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))]">
                    <CalendarDays className="w-3.5 h-3.5" />
                    Bijgewerkt {doc.updated}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-700 dark:text-cyan-400">
                    Openen
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  </Section>
);
