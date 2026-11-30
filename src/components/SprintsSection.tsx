import React, { useState, useEffect } from 'react';
import { ChevronDown, ExternalLink, Lock, CalendarRange, Search, Code2, BookOpen, CheckCircle2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { SprintData, SprintStory, StoryStatus } from '../types.ts';
import { Section, SectionHeader, Card, LuTag, StatusBadge, IconBadge, IconColor, TextLink } from './ui.tsx';

const STORY_STATUS_OPTIONS: StoryStatus[] = ['Nog te doen', 'In uitvoering', 'Afgerond'];

const STORY_STATUS_STYLES: Record<StoryStatus, string> = {
  Afgerond: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  'In uitvoering': 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  'Nog te doen': 'text-[rgb(var(--text-tertiary))] bg-[rgb(var(--bg))] border-[rgb(var(--border))]',
};

/** Het wachtwoord om statussen aan te passen blijft alleen in dit tabblad bewaard. */
const WACHTWOORD_KEY = 'statusWachtwoord';

type GroupKey = 'research' | 'user' | 'learning';

const GROUPS: { key: GroupKey; field: 'researchStories' | 'userStories' | 'learningStories'; title: string; uitleg: string; icon: LucideIcon; color: IconColor }[] = [
  {
    key: 'research',
    field: 'researchStories',
    title: 'Research stories',
    icon: Search,
    color: 'indigo',
    uitleg: 'Iets uitzoeken, zodat ik een onderbouwde keuze kan maken.',
  },
  {
    key: 'user',
    field: 'userStories',
    title: 'User stories',
    icon: Code2,
    color: 'cyan',
    uitleg: 'Iets bouwen dat een gebruiker echt helpt.',
  },
  {
    key: 'learning',
    field: 'learningStories',
    title: 'Learning stories',
    icon: BookOpen,
    color: 'amber',
    uitleg: 'Iets leren en laten zien dat ik het kan toepassen.',
  },
];

const StoryCard: React.FC<{
  story: SprintStory;
  storyKey: string;
  /** Status van de server (alleen voor sprints die nog lopen of nog komen). */
  overrideStatus?: StoryStatus;
  /** Mag de bezoeker de status aanpassen (ingelogd en sprint niet afgerond)? */
  editable: boolean;
  onStatusChange: (key: string, status: StoryStatus) => void;
}> = ({ story, storyKey, overrideStatus, editable, onStatusChange }) => {
  const [open, setOpen] = useState(false);
  const status: StoryStatus = overrideStatus || story.status || 'Nog te doen';

  const hasCriteria = Boolean(story.acceptanceCriteria?.length || story.qualityCriteria?.length);

  return (
    <Card className="p-5 sm:p-6 flex flex-col" hover>
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-1">
          {(story.linkedLUs || []).map((lu) => (
            <LuTag key={lu} lu={lu} />
          ))}
        </div>
        {editable ? (
          <select
            value={status}
            onChange={(e) => onStatusChange(storyKey, e.target.value as StoryStatus)}
            aria-label="Status van deze story"
            className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${STORY_STATUS_STYLES[status]}`}
          >
            {STORY_STATUS_OPTIONS.map((o) => (
              <option key={o} value={o} className="bg-[rgb(var(--surface))] text-[rgb(var(--text-primary))]">
                {o}
              </option>
            ))}
          </select>
        ) : (
          <StatusBadge status={status} />
        )}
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
            {story.evidenceLinks.map((link) => (
              <TextLink key={link.url + link.label} href={link.url} icon={ExternalLink} small>
                {link.label}
              </TextLink>
            ))}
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
  // Open op de lopende sprint, of als die nog leeg is op de laatste sprint met stories
  const [selected, setSelected] = useState<number>(() => {
    const heeftStories = (s: SprintData) =>
      s.researchStories.stories.length + s.userStories.stories.length + s.learningStories.stories.length > 0;
    if (currentIndex >= 0 && heeftStories(sprints[currentIndex])) return currentIndex;
    for (let i = sprints.length - 1; i >= 0; i--) if (heeftStories(sprints[i])) return i;
    return 0;
  });
  const [statusOverrides, setStatusOverrides] = useState<Record<string, StoryStatus>>({});
  const [wachtwoord, setWachtwoord] = useState<string>(() => {
    try {
      return sessionStorage.getItem(WACHTWOORD_KEY) || '';
    } catch {
      return '';
    }
  });
  const [loginOpen, setLoginOpen] = useState(false);
  const [invoer, setInvoer] = useState('');
  const [melding, setMelding] = useState('');
  const [bezig, setBezig] = useState(false);

  const uitloggen = (tekst = '') => {
    setWachtwoord('');
    setMelding(tekst);
    try {
      sessionStorage.removeItem(WACHTWOORD_KEY);
    } catch {
      // niets te doen
    }
  };

  const inloggen = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoer) return;
    setBezig(true);
    setMelding('');
    try {
      const res = await fetch('/api/story-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${invoer}` },
        body: JSON.stringify({ check: true }),
      });
      if (res.ok) {
        setWachtwoord(invoer);
        try {
          sessionStorage.setItem(WACHTWOORD_KEY, invoer);
        } catch {
          // dan geldt het alleen tot je de pagina ververst
        }
        setInvoer('');
        setLoginOpen(false);
      } else {
        const data = await res.json().catch(() => ({}));
        setMelding(data.error || 'Inloggen lukt niet.');
      }
    } catch {
      setMelding('De server is niet bereikbaar.');
    } finally {
      setBezig(false);
    }
  };

  // Haal de voor iedereen geldende statussen op bij het laden van de sectie
  useEffect(() => {
    fetch('/api/story-status')
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: Record<string, StoryStatus>) => setStatusOverrides((prev) => ({ ...prev, ...data })))
      .catch(() => {
        // API niet bereikbaar: de site werkt verder met de standaardstatussen
      });
  }, []);

  const handleStatusChange = async (key: string, status: StoryStatus) => {
    const vorige = statusOverrides[key];
    setStatusOverrides((prev) => ({ ...prev, [key]: status }));
    try {
      const res = await fetch('/api/story-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${wachtwoord}` },
        body: JSON.stringify({ key, status }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch (err) {
      // Niet opgeslagen: oude status terugzetten
      setStatusOverrides((prev) => {
        const next = { ...prev };
        if (vorige) next[key] = vorige;
        else delete next[key];
        return next;
      });
      if (String(err).includes('401')) uitloggen('Je bent uitgelogd. Log opnieuw in om statussen aan te passen.');
      else setMelding('Opslaan is niet gelukt. Probeer het opnieuw.');
    }
  };

  const sprint: SprintData = sprints[selected];
  const storiesIn = (s: SprintData) => GROUPS.reduce((n, g) => n + s[g.field].stories.length, 0);
  const isAfgerond = (idx: number) => currentIndex !== -1 && idx < currentIndex;
  const sprintState = (idx: number) =>
    isAfgerond(idx)
      ? 'Afgerond'
      : sprints[idx].isCurrent
      ? storiesIn(sprints[idx]) > 0
        ? 'Bezig'
        : 'Start binnenkort'
      : 'Gepland';
  const totalStories = storiesIn(sprint);
  // Afgeronde sprints liggen vast: daar telt alleen de status uit de data.
  const sprintLigtVast = isAfgerond(selected);

  return (
    <Section id="sprints" muted>
      <SectionHeader
        label="Sprints"
        icon={CalendarRange}
        title="Sprint-overzicht"
        intro="De minor duurt 16 weken, verdeeld over 8 sprints van 2 weken. Per sprint plan ik stories met acceptatie- en kwaliteitscriteria."
      />

      {/* Uitleg van de drie soorten stories */}
      <dl className="grid gap-4 sm:grid-cols-3 mb-10">
        {GROUPS.map((g) => (
          <Card key={g.key} className="p-4 flex items-start gap-3">
            <IconBadge icon={g.icon} color={g.color} size="sm" />
            <div>
              <dt className="text-sm font-semibold text-[rgb(var(--text-primary))]">{g.title}</dt>
              <dd className="mt-0.5 text-sm text-[rgb(var(--text-tertiary))]">{g.uitleg}</dd>
            </div>
          </Card>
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
              className={`shrink-0 min-w-[104px] rounded-2xl border px-3.5 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                active
                  ? 'border-transparent bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/25'
                  : 'border-[rgb(var(--border))] bg-[rgb(var(--surface))] hover:border-cyan-500/40'
              } ${state === 'Gepland' && !active ? 'opacity-70' : ''}`}
            >
              <span className={`flex items-center gap-1.5 text-sm font-bold ${active ? 'text-white' : 'text-[rgb(var(--text-primary))]'}`}>
                Sprint {s.sprintNumber}
                {state === 'Afgerond' && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-emerald-500'}`} />}
              </span>
              <span className={`mt-0.5 flex items-center gap-1.5 text-[11px] ${active ? 'text-white/85' : 'text-[rgb(var(--text-muted))]'}`}>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    active ? 'bg-white' : state === 'Afgerond' ? 'bg-emerald-500' : state === 'Gepland' ? 'bg-[rgb(var(--text-faint))]' : 'bg-cyan-500'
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
                  <h4 className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-[rgb(var(--text-secondary))]">
                    <IconBadge icon={g.icon} color={g.color} size="sm" />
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
                          overrideStatus={sprintLigtVast ? undefined : statusOverrides[key]}
                          editable={Boolean(wachtwoord) && !sprintLigtVast}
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

      {/* Alleen voor Max: statussen aanpassen na inloggen */}
      <div className="mt-10 pt-6 border-t border-[rgb(var(--border))] text-sm">
        {wachtwoord ? (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[rgb(var(--text-tertiary))]">
            <span>Je kunt nu de status aanpassen van stories in sprints die nog lopen.</span>
            <button type="button" onClick={() => uitloggen()} className="font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4">
              Uitloggen
            </button>
          </p>
        ) : loginOpen ? (
          <form onSubmit={inloggen} className="flex flex-wrap items-center gap-2">
            <label htmlFor="status-wachtwoord" className="sr-only">Wachtwoord</label>
            <input
              id="status-wachtwoord"
              type="password"
              autoComplete="current-password"
              value={invoer}
              onChange={(e) => setInvoer(e.target.value)}
              placeholder="Wachtwoord"
              className="w-56 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] px-3 py-1.5 text-sm text-[rgb(var(--text-primary))]"
            />
            <button
              type="submit"
              disabled={bezig || !invoer}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-1.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {bezig ? 'Bezig…' : 'Inloggen'}
            </button>
            <button type="button" onClick={() => { setLoginOpen(false); setMelding(''); }} className="px-2 py-1.5 text-sm text-[rgb(var(--text-muted))]">
              Annuleren
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]"
          >
            <Lock className="w-3.5 h-3.5" />
            Status aanpassen (alleen voor Max)
          </button>
        )}
        {melding && <p role="status" className="mt-2 text-sm text-amber-700 dark:text-amber-300">{melding}</p>}
      </div>
    </Section>
  );
};
