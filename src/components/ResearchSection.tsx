import React from 'react';
import { portfolioData } from '../data/portfolioData.ts';
import { Section, SectionHeader, Card, Tag } from './ui.tsx';

export const ResearchSection: React.FC = () => {
  const { research } = portfolioData;

  return (
    <Section id="onderzoek" muted>
      <SectionHeader label="Onderzoek" title="Mijn onderzoeksvraag" intro={research.subtitle} />

      <Card className="p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <Tag>{research.status}</Tag>
          <Tag>{research.publicationDate}</Tag>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[rgb(var(--text-muted))] mb-2">Hoofdvraag</p>
        <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-[rgb(var(--text-primary))] max-w-4xl">
          {research.title}
        </h3>

        <p className="mt-5 text-base leading-relaxed text-[rgb(var(--text-tertiary))] max-w-3xl">{research.summary}</p>

        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {research.subQuestions.map((sub) => (
            <li key={sub.number} className="rounded-xl border border-[rgb(var(--border))] p-5">
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">{sub.number}</p>
              <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">{sub.question}</p>
              <p className="mt-3 text-xs text-[rgb(var(--text-muted))]">{sub.purpose}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 pt-6 border-t border-[rgb(var(--border))] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[rgb(var(--text-primary))]">Wat het oplevert</p>
            <p className="mt-1 text-sm text-[rgb(var(--text-tertiary))]">{research.expectedOutcome}</p>
          </div>
          {research.reportUrl ? (
            <a
              href={research.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
            >
              Rapport downloaden
            </a>
          ) : (
            <span className="shrink-0 text-sm text-[rgb(var(--text-muted))]">Rapport volgt</span>
          )}
        </div>
      </Card>
    </Section>
  );
};
