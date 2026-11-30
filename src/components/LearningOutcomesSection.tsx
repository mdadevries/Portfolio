import React, { useState } from 'react';
import { ChevronDown, ExternalLink, GraduationCap, Search, Code2, BookOpen, FileText, Presentation, Globe, CalendarDays } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { EvidenceItem } from '../types.ts';
import { Section, SectionHeader, Card, Tag, StatusBadge, LU_COLORS, TextLink } from './ui.tsx';

const STORY: Record<EvidenceItem['storyType'], { label: string; icon: LucideIcon; cls: string }> = {
  Research: { label: 'Research story', icon: Search, cls: 'text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 border-indigo-500/25' },
  User: { label: 'User story', icon: Code2, cls: 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25' },
  Learning: { label: 'Learning story', icon: BookOpen, cls: 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25' },
};

const FORMAT_ICON: Record<string, LucideIcon> = { Presentatie: Presentation, Website: Globe };

/** Eerste getal uit "Sprint 3" of "Sprint 1 t/m 5", om op sprint te sorteren. */
const sprintNr = (s: string) => {
  const m = s.match(/\d+/);
  return m ? parseInt(m[0], 10) : 99;
};

const EvidenceRow: React.FC<{ item: EvidenceItem }> = ({ item }) => {
  const formats = item.formats?.length ? item.formats : item.format ? [item.format] : [];
  const links = item.links?.length
    ? item.links
    : item.linkUrl
    ? [{ label: 'Open bewijsstuk', url: item.linkUrl }]
    : [];

  return (
    <li
      id={`evidence-card-${item.id}`}
      className="grid gap-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[88px_minmax(0,1fr)]"
    >
      <p className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[rgb(var(--text-muted))]">
        <CalendarDays className="w-3.5 h-3.5" />
        {item.dateOrSprint}
      </p>

      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <h4 className="text-base font-semibold text-[rgb(var(--text-primary))] max-w-2xl">{item.title}</h4>
          <StatusBadge status={item.status} />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-tertiary))] max-w-3xl">{item.summary}</p>

        {item.image && (
          <a href={item.image} target="_blank" rel="noopener noreferrer" className="mt-4 block max-w-md">
            <img
              src={item.image}
              alt={item.imageAlt || item.title}
              loading="lazy"
              className="w-full rounded-lg border border-[rgb(var(--border))]"
            />
          </a>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {(() => {
            const st = STORY[item.storyType];
            const Icon = st.icon;
            return (
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold border ${st.cls}`}>
                <Icon className="w-3 h-3" />
                {st.label}
              </span>
            );
          })()}
          {formats.map((f) => {
            const Icon = FORMAT_ICON[f] || FileText;
            return (
              <Tag key={f}>
                <Icon className="w-3 h-3" />
                {f}
              </Tag>
            );
          })}
        </div>

        {links.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
            {links.map((link) => (
              <TextLink key={link.url + link.label} href={link.url} icon={ExternalLink}>
                {link.label}
              </TextLink>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  );
};

export const LearningOutcomesSection: React.FC = () => {
  const { learningOutcomes } = portfolioData;
  const [selectedId, setSelectedId] = useState('LU1');
  const [criteriaOpen, setCriteriaOpen] = useState(false);

  const lu = learningOutcomes.find((l) => l.id === selectedId) || learningOutcomes[0];
  const evidence = [...lu.evidence].sort((a, b) => sprintNr(a.dateOrSprint) - sprintNr(b.dateOrSprint));

  return (
    <Section id="leeruitkomsten">
      <SectionHeader
        label="Leeruitkomsten"
        icon={GraduationCap}
        title="Bewijs per leeruitkomst"
        intro="De minor heeft vijf leeruitkomsten. Kies er een om te zien wat ik ervoor heb gedaan, per sprint."
      />

      {/* Keuze van de leeruitkomst */}
      <div role="tablist" aria-label="Leeruitkomsten" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-8">
        {learningOutcomes.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={active}
              id={`sidebar-lu-btn-${item.id.toLowerCase()}`}
              onClick={() => {
                setSelectedId(item.id);
                setCriteriaOpen(false);
              }}
              className={`relative overflow-hidden flex flex-col justify-start text-left rounded-2xl border p-4 transition-all focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                active
                  ? 'border-cyan-500/60 bg-[rgb(var(--surface))] shadow-lg shadow-cyan-500/10'
                  : 'border-[rgb(var(--border))] bg-[rgb(var(--surface))] hover:border-cyan-500/40 hover:-translate-y-0.5'
              }`}
            >
              {active && <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-indigo-600" />}
              <span className="flex w-full items-center justify-between gap-2">
                <span className={`px-1.5 py-0.5 rounded-md text-xs font-bold border ${LU_COLORS[item.id]}`}>
                  {item.code}
                </span>
                <span className="text-xs text-[rgb(var(--text-muted))]">{item.evidence.length} stukken</span>
              </span>
              <span className="mt-2 block text-sm font-semibold leading-snug text-[rgb(var(--text-primary))] line-clamp-2">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      <Card className="p-6 sm:p-10" id={`lu-card-${lu.id.toLowerCase()}`}>
        <div className="pb-6 border-b border-[rgb(var(--border))]">
          <div className="flex items-start gap-4">
            <span className={`inline-flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl border font-display text-base font-bold ${LU_COLORS[lu.id]}`}>
              {lu.code}
            </span>
            <h3 className="pt-1 font-display text-2xl font-bold tracking-tight text-[rgb(var(--text-primary))]">
              {lu.title}
            </h3>
          </div>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[rgb(var(--text-tertiary))] max-w-3xl">
            {lu.shortDescription}
          </p>

          <button
            type="button"
            onClick={() => setCriteriaOpen((v) => !v)}
            aria-expanded={criteriaOpen}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[rgb(var(--text-secondary))] hover:text-cyan-700 dark:hover:text-cyan-300"
          >
            {criteriaOpen ? 'Verberg criteria' : 'Toon criteria'}
            <ChevronDown className={`w-4 h-4 transition-transform ${criteriaOpen ? 'rotate-180' : ''}`} />
          </button>
          {criteriaOpen && (
            <ul className="mt-3 space-y-1.5 list-disc pl-5 text-sm leading-relaxed text-[rgb(var(--text-tertiary))] max-w-3xl">
              {lu.criteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </div>

        <ul className="pt-6 divide-y divide-[rgb(var(--border))]">
          {evidence.map((item) => (
            <EvidenceRow key={item.id} item={item} />
          ))}
        </ul>
      </Card>
    </Section>
  );
};
