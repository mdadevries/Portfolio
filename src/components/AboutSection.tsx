import React from 'react';
import { User, Eye, Zap, Flame, Compass, Workflow, CheckCircle2, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { renderWithBold } from '../utils/renderWithBold.tsx';
import { Section, SectionHeader, Card, IconBadge, IconColor } from './ui.tsx';

const TAG_COLORS: Record<IconColor, string> = {
  cyan: 'text-cyan-700 dark:text-cyan-300',
  indigo: 'text-indigo-700 dark:text-indigo-300',
  emerald: 'text-emerald-700 dark:text-emerald-300',
  amber: 'text-amber-700 dark:text-amber-300',
  rose: 'text-rose-700 dark:text-rose-300',
};

const ListCard: React.FC<{
  icon: LucideIcon;
  color: IconColor;
  title: string;
  subtitle: string;
  items: { title: string; description: string; tag: string }[];
}> = ({ icon, color, title, subtitle, items }) => (
  <Card className="p-6 sm:p-7" hover>
    <div className="flex items-center gap-3 mb-5">
      <IconBadge icon={icon} color={color} />
      <div>
        <h3 className="text-base font-bold text-[rgb(var(--text-primary))]">{title}</h3>
        <p className="text-xs text-[rgb(var(--text-muted))]">{subtitle}</p>
      </div>
    </div>
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.title}>
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[rgb(var(--text-primary))]">{item.title}</p>
            <span
              className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg))] ${TAG_COLORS[color]}`}
            >
              {item.tag}
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[rgb(var(--text-tertiary))]">{item.description}</p>
        </li>
      ))}
    </ul>
  </Card>
);

export const AboutSection: React.FC = () => {
  const { about } = portfolioData;

  const ervaring: { label: string; icon: LucideIcon; cls: string }[] = [
    { label: 'Power Automate', icon: Workflow, cls: 'text-cyan-700 dark:text-cyan-300' },
    { label: 'n8n', icon: Zap, cls: 'text-indigo-700 dark:text-indigo-300' },
    { label: 'Lean en BPMN', icon: CheckCircle2, cls: 'text-emerald-700 dark:text-emerald-300' },
  ];

  return (
    <Section id="over-mij" muted>
      <SectionHeader label="Over mij" icon={User} title="Over Max" />

      <div className="grid gap-6 lg:grid-cols-12 mb-6">
        <Card className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4 text-base leading-relaxed text-[rgb(var(--text-secondary))]">
            {about.bioParagraphs.map((p, i) => (
              <p key={i}>{renderWithBold(p)}</p>
            ))}
          </div>
          <div className="pt-5 border-t border-[rgb(var(--border))] flex flex-wrap gap-2">
            {ervaring.map(({ label, icon: Icon, cls }) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-[rgb(var(--border))] bg-[rgb(var(--bg))] ${cls}`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </span>
            ))}
          </div>
        </Card>

        <div className="lg:col-span-5 relative rounded-3xl p-[1px] bg-gradient-to-br from-cyan-500/60 via-[rgb(var(--border))] to-indigo-500/60">
          <div className="h-full rounded-[23px] bg-[rgb(var(--surface))] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <IconBadge icon={Eye} color="cyan" />
              <div>
                <h3 className="text-base font-bold text-[rgb(var(--text-primary))]">Hoe ik naar AI kijk</h3>
                <p className="text-xs text-cyan-700 dark:text-cyan-400 font-medium">Een mens houdt de controle</p>
              </div>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[rgb(var(--text-secondary))]">{about.aiVision}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <ListCard icon={Zap} color="indigo" title="Waar ik goed in ben" subtitle="Sterke punten" items={about.talents} />
        <ListCard icon={Flame} color="amber" title="Wat me energie geeft" subtitle="Waar ik blij van word" items={about.passions} />
        <Card className="p-6 sm:p-7 flex flex-col justify-between" hover>
          <div>
            <div className="flex items-center gap-3 mb-5">
              <IconBadge icon={Compass} color="emerald" />
              <div>
                <h3 className="text-base font-bold text-[rgb(var(--text-primary))]">{about.ambitions.title}</h3>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Doel: {about.ambitions.targetRole}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[rgb(var(--text-tertiary))]">{about.ambitions.description}</p>
          </div>
          <p className="mt-5 flex items-center gap-2 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-3 py-2.5 text-xs text-[rgb(var(--text-tertiary))]">
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            Bedrijfskunde en AI samen
          </p>
        </Card>
      </div>
    </Section>
  );
};
