import React from 'react';
import { ArrowUpRight, Code2, FileCheck2, LineChart, Filter, Lock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { Section, SectionHeader, Card, StatusBadge, LuTag, IconBadge, IconColor, TextLink } from './ui.tsx';

const PROJECT_ICON: Record<string, { icon: LucideIcon; color: IconColor }> = {
  'proj-redpharma': { icon: FileCheck2, color: 'cyan' },
  'proj-beleggingen': { icon: LineChart, color: 'indigo' },
  'proj-scout': { icon: Filter, color: 'emerald' },
};

export const ProjectsSection: React.FC = () => {
  const { projects } = portfolioData;
  const [hoofd, ...rest] = projects;

  const meta = (id: string) => PROJECT_ICON[id] || { icon: Code2, color: 'cyan' as IconColor };

  const Links: React.FC<{ p: (typeof projects)[number] }> = ({ p }) =>
    p.demoUrl || p.docsUrl || p.note ? (
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        {p.demoUrl && (
          <TextLink href={p.demoUrl} icon={ArrowUpRight}>
            Bekijk de website
          </TextLink>
        )}
        {p.docsUrl && (
          <TextLink href={p.docsUrl} icon={ArrowUpRight}>
            Bekijk de documentatie
          </TextLink>
        )}
        {p.note && (
          <span className="inline-flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))]">
            <Lock className="w-3 h-3" />
            {p.note}
          </span>
        )}
      </div>
    ) : null;

  const Stack: React.FC<{ p: (typeof projects)[number] }> = ({ p }) => (
    <div className="mt-5 flex flex-wrap items-center gap-1.5">
      {p.learningOutcomes.map((lu) => (
        <LuTag key={lu} lu={lu} />
      ))}
      {p.techStack.map((t) => (
        <span
          key={t}
          className="px-2 py-0.5 rounded-md text-[11px] font-medium border border-[rgb(var(--border))] bg-[rgb(var(--bg))] text-[rgb(var(--text-tertiary))]"
        >
          {t}
        </span>
      ))}
    </div>
  );

  return (
    <Section id="projecten" muted>
      <SectionHeader
        label="Projecten"
        icon={Code2}
        title="Wat ik bouw"
        intro="De oplossingen die ik tijdens de minor heb gebouwd of nog bouw. De details per sprint staan in het sprint-overzicht."
      />

      {hoofd && (
        <div id={`project-card-${hoofd.id}`} className="relative rounded-3xl p-[1px] bg-gradient-to-br from-cyan-500/60 via-[rgb(var(--border))] to-indigo-500/60 shadow-xl shadow-cyan-900/5 dark:shadow-black/30 mb-6">
          <div className="relative overflow-hidden rounded-[23px] bg-[rgb(var(--surface))] p-6 sm:p-10">
            <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <IconBadge icon={meta(hoofd.id).icon} color={meta(hoofd.id).color} />
                <StatusBadge status={hoofd.status} />
                <span className="text-xs text-[rgb(var(--text-muted))]">{hoofd.sprint}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--text-primary))]">
                {hoofd.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[rgb(var(--text-tertiary))] max-w-3xl">
                {hoofd.description}
              </p>
              <Stack p={hoofd} />
              <Links p={hoofd} />
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {rest.map((p) => (
          <Card key={p.id} id={`project-card-${p.id}`} className="p-6 sm:p-7 flex flex-col" hover>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <IconBadge icon={meta(p.id).icon} color={meta(p.id).color} size="sm" />
              <StatusBadge status={p.status} />
              <span className="text-xs text-[rgb(var(--text-muted))]">{p.sprint}</span>
            </div>
            <h3 className="font-display text-xl font-bold tracking-tight text-[rgb(var(--text-primary))]">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--text-tertiary))]">{p.description}</p>
            <Stack p={p} />
            <div className="mt-auto">
              <Links p={p} />
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};
