import React from 'react';
import { portfolioData } from '../data/portfolioData.ts';
import { renderWithBold } from '../utils/renderWithBold.tsx';
import { Section, SectionHeader, Card } from './ui.tsx';

const ListBlock: React.FC<{
  title: string;
  items: { title: string; description: string }[];
}> = ({ title, items }) => (
  <Card className="p-6">
    <h3 className="text-base font-bold text-[rgb(var(--text-primary))] mb-4">{title}</h3>
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.title}>
          <p className="text-sm font-semibold text-[rgb(var(--text-secondary))]">{item.title}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-[rgb(var(--text-tertiary))]">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  </Card>
);

export const AboutSection: React.FC = () => {
  const { about } = portfolioData;

  return (
    <Section id="over-mij" muted>
      <SectionHeader label="Over mij" title="Over Max" />

      <div className="grid gap-6 lg:grid-cols-5 mb-6">
        <div className="lg:col-span-3 space-y-4 text-base leading-relaxed text-[rgb(var(--text-secondary))]">
          {about.bioParagraphs.map((p, i) => (
            <p key={i}>{renderWithBold(p)}</p>
          ))}
          <div className="pt-2 flex flex-wrap gap-2">
            {['Power Automate', 'n8n', 'Lean en BPMN'].map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-xs font-medium border border-[rgb(var(--border))] text-[rgb(var(--text-tertiary))] bg-[rgb(var(--surface))]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <Card className="lg:col-span-2 p-6 border-l-4 border-l-cyan-600 dark:border-l-cyan-400">
          <h3 className="text-base font-bold text-[rgb(var(--text-primary))] mb-3">Hoe ik naar AI kijk</h3>
          <p className="text-sm leading-relaxed text-[rgb(var(--text-secondary))]">{about.aiVision}</p>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <ListBlock title="Waar ik goed in ben" items={about.talents} />
        <ListBlock title="Wat me energie geeft" items={about.passions} />
        <Card className="p-6">
          <h3 className="text-base font-bold text-[rgb(var(--text-primary))] mb-1">{about.ambitions.title}</h3>
          <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 mb-3">
            {about.ambitions.targetRole}
          </p>
          <p className="text-sm leading-relaxed text-[rgb(var(--text-tertiary))]">
            {about.ambitions.description}
          </p>
        </Card>
      </div>
    </Section>
  );
};
