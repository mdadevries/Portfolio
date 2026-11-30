import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { documenten } from '../data/documentatie.ts';
import { Section, SectionHeader } from './ui.tsx';

export const DocumentatieSection: React.FC = () => (
  <Section id="documentatie" muted>
    <SectionHeader
      label="Documentatie"
      title="Uitleg bij mijn projecten"
      intro="Hoe iets werkt en wat de volgende stappen zijn, zodat ik en anderen het snel terugvinden."
    />

    <ul className="grid gap-6 md:grid-cols-2">
      {documenten.map((doc) => (
        <li key={doc.id}>
          <a
            href={doc.href}
            id={`doc-card-${doc.id}`}
            className="group flex h-full flex-col rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6 sm:p-7 transition-colors hover:border-cyan-600/60 dark:hover:border-cyan-400/60 focus-visible:outline-2 focus-visible:outline-cyan-500"
          >
            <p className="text-xs font-medium text-[rgb(var(--text-muted))]">
              {doc.project} · {doc.category}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[rgb(var(--text-primary))] group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
              {doc.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-tertiary))]">{doc.summary}</p>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Onderwerpen">
              {doc.topics.map((topic) => (
                <li
                  key={topic}
                  className="px-2 py-0.5 rounded-md text-[11px] text-[rgb(var(--text-tertiary))] border border-[rgb(var(--border))]"
                >
                  {topic}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6 flex items-center justify-between gap-3 text-sm">
              <span className="text-xs text-[rgb(var(--text-muted))]">Bijgewerkt {doc.updated}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-cyan-700 dark:text-cyan-400">
                Openen
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  </Section>
);
