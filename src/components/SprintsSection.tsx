import React, { useState, useEffect } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { SprintData, SprintStory, StoryStatus } from '../types.ts';
import { Section, SectionHeader, Card, LuTag } from './ui.tsx';

const STORY_STATUS_OPTIONS: StoryStatus[] = ['Nog te doen', 'In uitvoering', 'Afgerond'];

const STORY_STATUS_STYLES: Record<StoryStatus, string> = {
  Afgerond: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  'In uitvoering': 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  'Nog te doen': 'text-[rgb(var(--text-tertiary))] bg-[rgb(var(--bg))] border-[rgb(var(--border))]',
};

const STORY_STATUS_OVERRIDES_KEY = 'storyStatusOverrides';

type GroupKey = 'research' | 'user' | 'learning';

const GROUPS: { key: GroupKey; field: 'researchStories' | 'userStories' | 'learningStories'; title: string; uitleg: string }[] = [
  {
    key: 'research',
    field: 'researchStories',
    title: 'Research stories',
    uitleg: 'Iets uitzoeken, zodat ik een onderbouwde keuze kan maken.',
  },
  {
    key: 'user',
    field: 'userStories',
    title: 'User stories',
    uitleg: 'Iets bouwen dat een gebruiker echt helpt.',
  },
  {
    key: 'learning',
    field: 'learningStories',
    title: 'Learning stories',
    uitleg: 'Iets leren en laten zien dat ik het kan toepassen.',
  },
];

const readStatusOverride = (key: string): StoryStatus | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORY_STATUS_OVERRIDES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, StoryStatus>;
    return parsed[key] ?? null;
  } catch {
    return null;
  }
};

const writeStatusOverride = (key: string, status: StoryStatus) => {
  try {
    const raw = localStorage.getItem(STORY_STATUS_OVERRIDES_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, StoryStatus>) : {};
    parsed[key] = status;
    localStorage.setItem(STORY_STATUS_OVERRIDES_KEY, JSON.stringify(parsed));
  } catch {
    // localStorage niet beschikbaar: de status geldt dan alleen voor deze sessie
  }
};

const StoryCard: React.FC<{
  story: SprintStory;
  storyKey: string;
  overrideStatus?: StoryStatus;
  onStatusChange: (key: string, status: StoryStatus) => void;
}> = ({ story, storyKey, overrideStatus, onStatusChange }) => {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<StoryStatus>(
    () => readStatusOverride(storyKey) || story.status || 'Nog te doen'
  );

  // Zodra de status van de server binnenkomt, is die leidend (geldt voor alle bezoekers)
  useEffect(() => {
    if (overrideStatus) {
      setStatus(overrideStatus);
      writeStatusOverride(storyKey, overrideStatus);
    }
  }, [overrideStatus, storyKey]);

  const handleStatusChange = (newStatus: StoryStatus) => {
    setStatus(newStatus);
    writeStatusOverride(storyKey, newStatus);
    onStatusChange(storyKey, newStatus);
  };

  const hasCriteria = Boolean(story.acceptanceCriteria?.length || story.qualityCriteria?.length);

  return (
    <Card className="p-5 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-1">
          {(story.linkedLUs || []).map((lu) => (
            <LuTag key={lu} lu={lu} />
          ))}
        </div>
        <select
          value={status}
          onChange={(e) => handleStatusChange(e.target.value as StoryStatus)}
          aria-label="Status van deze story"
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${STORY_STATUS_STYLES[status]}`}
        >
          {STORY_STATUS_OPTIONS.map((o) => (
            <option key={o} value={o} className="bg-[rgb(var(--surface))] text-[rgb(var(--text-primary))]">
              {o}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">
        <span className="text-[rgb(var(--text-muted))]">Als</span> {story.role},{' '}
        <span className="text-[rgb(var(--text-muted))]">wil ik</span>{' '}
        <span className="font-semibold text-[rgb(var(--text-primary))]">{story.goal}</span>,{' '}
        <span className="text-[rgb(var(--text-muted))]">zodat</span> {story.value}
      </p>

      {hasCriteria && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[rgb(var(--text-tertiary))] hover:text-cyan-700 dark:hover:text-cyan-300"
          >
            {open ? 'Verberg criteria' : 'Toon criteria'}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          {open && (
            <div className="mt-3 space-y-3 text-xs leading-relaxed text-[rgb(var(--text-tertiary))]">
              {story.acceptanceCriteria?.length ? (
                <div>
                  <p className="font-semibold text-[rgb(var(--text-secondary))] mb-1">Acceptatiecriteria</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {story.acceptanceCriteria.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {story.qualityCriteria?.length ? (
                <div>
                  <p className="font-semibold text-[rgb(var(--text-secondary))] mb-1">Kwaliteitscriteria</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {story.qualityCriteria.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
        </div>
      )}

      <div className="mt-auto pt-4">
        {story.evidenceLinks?.length ? (
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-3 border-t border-[rgb(var(--border))]">
            {story.evidenceLinks.map((link) => {
              const external = /^https?:\/\//.test(link.url) || /\.(pdf|pptx|docx|png|webp)$/.test(link.url);
              return (
                <a
                  key={link.url + link.label}
                  href={link.url}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
                >
                  {link.label}
                  {external && <ExternalLink className="w-3 h-3" />}
                </a>
              );
            })}
          </div>
        ) : (
          <p className="pt-3 border-t border-[rgb(var(--border))] text-xs text-[rgb(var(--text-muted))]">
            {story.evidenceNote || 'Bewijs volgt zodra deze story klaar is.'}
          </p>
        )}
      </div>
    </Card>
  );
};

export const SprintsSection: React.FC = () => {
  const { sprints } = portfolioData;
  const currentIndex = sprints.findIndex((s) => s.isCurrent);
  const [selected, setSelected] = useState<number>(currentIndex >= 0 ? currentIndex : 0);
  const [statusOverrides, setStatusOverrides] = useState<Record<string, StoryStatus>>({});

  // Haal de voor iedereen geldende statussen op bij het laden van de sectie
  useEffect(() => {
    fetch('/api/story-status')
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: Record<string, StoryStatus>) => setStatusOverrides((prev) => ({ ...prev, ...data })))
      .catch(() => {
        // API niet bereikbaar: de site werkt verder met de standaardstatussen
      });
  }, []);

  const handleStatusChange = (key: string, status: StoryStatus) => {
    setStatusOverrides((prev) => ({ ...prev, [key]: status }));
    fetch('/api/story-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, status }),
    }).catch(() => {
      // Opslaan mislukt: de wijziging geldt wel in deze browser
    });
  };

  const sprint: SprintData = sprints[selected];
  const sprintState = (idx: number) =>
    sprints[idx].isCurrent ? 'Bezig' : currentIndex !== -1 && idx < currentIndex ? 'Afgerond' : 'Gepland';
  const totalStories = GROUPS.reduce((n, g) => n + sprint[g.field].stories.length, 0);

  return (
    <Section id="sprints">
      <SectionHeader
        label="Sprints"
        title="Sprint-overzicht"
        intro="De minor duurt 16 weken, verdeeld over 8 sprints van 2 weken. Per sprint plan ik stories met acceptatie- en kwaliteitscriteria."
      />

      {/* Uitleg van de drie soorten stories */}
      <dl className="grid gap-4 sm:grid-cols-3 mb-10">
        {GROUPS.map((g) => (
          <div key={g.key} className="border-l-2 border-cyan-600/40 dark:border-cyan-400/40 pl-4">
            <dt className="text-sm font-semibold text-[rgb(var(--text-primary))]">{g.title}</dt>
            <dd className="mt-0.5 text-sm text-[rgb(var(--text-tertiary))]">{g.uitleg}</dd>
          </div>
        ))}
      </dl>

      {/* Sprintkeuze */}
      <div role="tablist" aria-label="Sprints" className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {sprints.map((s, idx) => {
          const active = idx === selected;
          const state = sprintState(idx);
          return (
            <button
              key={s.sprintNumber}
              role="tab"
              aria-selected={active}
              id={`sprint-timeline-btn-${s.sprintNumber}`}
              onClick={() => setSelected(idx)}
              className={`shrink-0 min-w-[92px] rounded-xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                active
                  ? 'border-cyan-600 bg-[rgb(var(--surface))] ring-1 ring-cyan-600 dark:border-cyan-400 dark:ring-cyan-400'
                  : 'border-[rgb(var(--border))] bg-[rgb(var(--surface))] hover:border-[rgb(var(--border-hover))]'
              } ${state === 'Gepland' && !active ? 'opacity-70' : ''}`}
            >
              <span className="block text-sm font-bold text-[rgb(var(--text-primary))]">Sprint {s.sprintNumber}</span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[rgb(var(--text-muted))]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    state === 'Afgerond' ? 'bg-emerald-500' : state === 'Bezig' ? 'bg-cyan-500' : 'bg-[rgb(var(--text-faint))]'
                  }`}
                />
                {state}
              </span>
            </button>
          );
        })}
      </div>

      {/* Geselecteerde sprint */}
      <div className="mt-6">
        <div className="mb-6">
          <p className="text-sm text-[rgb(var(--text-muted))]">
            Sprint {sprint.sprintNumber} · {sprint.period} · {sprintState(selected)}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[rgb(var(--text-primary))]">
            {sprint.title}
          </h3>
          <p className="mt-1 text-sm text-[rgb(var(--text-tertiary))]">Lesthema: {sprint.theme}</p>
        </div>

        {totalStories === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-sm text-[rgb(var(--text-tertiary))]">
              Deze sprint is nog niet gepland. De stories komen hier te staan zodra de sprint begint.
            </p>
          </Card>
        ) : (
          <div className="space-y-8">
            {GROUPS.map((g) => {
              const stories = sprint[g.field].stories;
              if (stories.length === 0) return null;
              return (
                <div key={g.key}>
                  <h4 className="mb-3 text-sm font-semibold text-[rgb(var(--text-secondary))]">
                    {g.title} <span className="font-normal text-[rgb(var(--text-muted))]">({stories.length})</span>
                  </h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    {stories.map((story, i) => {
                      const key = `sprint-${sprint.sprintNumber}-${g.key}-${i}`;
                      return (
                        <StoryCard
                          key={key}
                          story={story}
                          storyKey={key}
                          overrideStatus={statusOverrides[key]}
                          onStatusChange={handleStatusChange}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
};
