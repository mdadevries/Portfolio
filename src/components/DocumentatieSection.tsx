import React from 'react';
import { FolderOpen, CalendarDays, ArrowUpRight, Workflow } from 'lucide-react';
import { documenten } from '../data/documentatie.ts';

// Kleine schets van een processchema als plaatje op de kaart.
const SchemaSchets: React.FC = () => (
  <svg viewBox="0 0 240 150" className="w-full h-full" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="84" y="10" width="72" height="20" rx="10" className="text-cyan-600 dark:text-cyan-400" />
      <path d="M120 30v12" />
      <rect x="78" y="42" width="84" height="22" rx="3" />
      <path d="M120 64v10" />
      <path d="M120 74l22 14-22 14-22-14z" className="text-cyan-600 dark:text-cyan-400" />
      <path d="M142 88h24" />
      <rect x="166" y="78" width="60" height="20" rx="3" />
      <path d="M196 78V54h-34" strokeDasharray="4 3" />
      <path d="M120 102v12" />
      <rect x="84" y="114" width="72" height="20" rx="10" className="text-cyan-600 dark:text-cyan-400" />
      <path d="M14 53h40M14 88h40M14 124h40" strokeDasharray="2 4" opacity="0.5" />
    </g>
  </svg>
);

export const DocumentatieSection: React.FC = () => (
  <section
    id="documentatie"
    className="py-20 md:py-28 relative border-t border-[rgb(var(--border-subtle))] bg-[rgb(var(--bg-deep))]"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[rgb(var(--surface))] border border-[rgb(var(--border))] text-[rgb(var(--text-secondary))] mb-4 shadow-sm">
          <FolderOpen className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
          <span>Naslag</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[rgb(var(--text-primary))] tracking-tight mb-4">
          Documentatie
        </h2>
        <p className="text-[rgb(var(--text-tertiary))] text-base sm:text-lg leading-relaxed">
          Uitleg en processchema's bij mijn projecten. Hier staat hoe iets werkt, zodat ik en
          anderen het snel terugvinden.
        </p>
      </div>

      <ul className="flex flex-col gap-6">
        {documenten.map((doc) => (
          <li key={doc.id}>
            <a
              href={doc.href}
              id={`doc-card-${doc.id}`}
              className="group grid md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] rounded-3xl bg-[rgb(var(--surface))]/80 border border-[rgb(var(--border))]/90 hover:border-cyan-500/50 overflow-hidden shadow-xl shadow-black/10 dark:shadow-black/25 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <div className="relative bg-[rgb(var(--surface-sunken))] border-b md:border-b-0 md:border-r border-[rgb(var(--border))]/80 p-6 flex items-center justify-center text-[rgb(var(--text-muted))]">
                <div className="w-full max-w-[240px] aspect-[8/5]">
                  <SchemaSchets />
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
                    <Workflow className="w-3.5 h-3.5" />
                    {doc.category}
                  </span>
                  <span className="px-3 py-1 rounded-xl text-xs font-semibold bg-[rgb(var(--bg))] text-[rgb(var(--text-secondary))] border border-[rgb(var(--border))]">
                    {doc.project}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[rgb(var(--text-primary))] tracking-tight mb-2 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[rgb(var(--text-tertiary))] leading-relaxed max-w-2xl">
                    {doc.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5" aria-label="Onderwerpen">
                  {doc.topics.map((topic) => (
                    <li
                      key={topic}
                      className="px-2.5 py-1 rounded-lg text-xs text-[rgb(var(--text-tertiary))] bg-[rgb(var(--bg))] border border-[rgb(var(--border))]"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-[rgb(var(--border))]/80 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))]">
                    <CalendarDays className="w-3.5 h-3.5" />
                    Bijgewerkt {doc.updated}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                    Open document
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
