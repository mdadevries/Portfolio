import React from 'react';
import { ArrowRight, Workflow, CalendarCheck, FolderKanban, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData.ts';
import { LinkButton, LU_COLORS, StatusBadge } from './ui.tsx';

export const HeroSection: React.FC = () => {
  const { hero, sprints, projects, learningOutcomes } = portfolioData;

  const currentIndex = sprints.findIndex((s) => s.isCurrent);
  const afgerond = currentIndex >= 0 ? currentIndex : sprints.length;
  const huidigeSprint = currentIndex >= 0 ? sprints[currentIndex] : undefined;
  const hoofdproject = projects.find((p) => p.status === 'In ontwikkeling');
  const maxBewijs = Math.max(...learningOutcomes.map((lu) => lu.evidence.length), 1);

  const [titelDeel1, titelDeel2] = hero.title.includes(':')
    ? [hero.title.split(':')[0] + ':', hero.title.split(':').slice(1).join(':').trim()]
    : [hero.title, ''];

  return (
    <section id="hero-section" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Zachte gloed op de achtergrond */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 right-0 w-[420px] h-[420px] rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid gap-12 lg:grid-cols-12 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border border-cyan-500/30 bg-[rgb(var(--surface))]/80 text-cyan-700 dark:text-cyan-300 shadow-sm backdrop-blur mb-6">
            <Workflow className="w-4 h-4" />
            {hero.eyebrow}
          </span>

          {/* Enige H1 van de pagina */}
          <h1
            id="hero-main-title"
            className="font-display text-[2.2rem] sm:text-5xl lg:text-[3.1rem] font-bold tracking-tight leading-[1.08] text-[rgb(var(--text-primary))]"
          >
            {titelDeel1}{' '}
            {titelDeel2 && (
              <span className="bg-gradient-to-r from-cyan-600 via-indigo-600 to-indigo-700 dark:from-cyan-400 dark:via-indigo-300 dark:to-indigo-400 bg-clip-text text-transparent">
                {titelDeel2}
              </span>
            )}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[rgb(var(--text-tertiary))] max-w-xl">{hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LinkButton href="#leeruitkomsten" primary>
              Bewijs per leeruitkomst
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </LinkButton>
            <LinkButton href="#sprints">Sprint-overzicht</LinkButton>
            <LinkButton href="#documentatie">Documentatie</LinkButton>
          </div>
        </motion.div>

        {/* Voortgangspaneel */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
          aria-label="Voortgang in de minor"
        >
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-cyan-500/50 via-[rgb(var(--border))] to-indigo-500/50 shadow-xl shadow-cyan-900/10 dark:shadow-black/40">
            <div className="rounded-[23px] bg-[rgb(var(--surface))]/95 backdrop-blur p-6 sm:p-7">
              {/* Sprints */}
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold text-[rgb(var(--text-primary))]">
                  <CalendarCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  Sprints afgerond
                </span>
                <span className="font-display text-2xl font-bold text-[rgb(var(--text-primary))]">
                  {afgerond}
                  <span className="text-base font-semibold text-[rgb(var(--text-muted))]">/{sprints.length}</span>
                </span>
              </div>
              <div className="mt-3 grid grid-cols-8 gap-1.5" aria-hidden="true">
                {sprints.map((s, i) => (
                  <span
                    key={s.sprintNumber}
                    className={`h-2 rounded-full ${
                      i < afgerond
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-500'
                        : s.isCurrent
                        ? 'bg-cyan-500/30'
                        : 'bg-[rgb(var(--border))]'
                    }`}
                  />
                ))}
              </div>
              {huidigeSprint && (
                <p className="mt-2 text-xs text-[rgb(var(--text-muted))]">
                  Volgende: sprint {huidigeSprint.sprintNumber}, {huidigeSprint.period.toLowerCase()}
                </p>
              )}

              {/* Hoofdproject */}
              {hoofdproject && (
                <a
                  href="#projecten"
                  className="mt-6 flex items-center gap-3 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-4 transition-colors hover:border-cyan-500/50"
                >
                  <span className="inline-flex w-10 h-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
                    <FolderKanban className="w-5 h-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-[rgb(var(--text-muted))]">Hoofdproject</span>
                    <span className="block text-sm font-semibold text-[rgb(var(--text-primary))]">
                      {hoofdproject.title}
                    </span>
                    <span className="mt-1.5 block">
                      <StatusBadge status={hoofdproject.status} />
                    </span>
                  </span>
                </a>
              )}

              {/* Bewijs per LU */}
              <div className="mt-6">
                <span className="flex items-center gap-2 text-sm font-semibold text-[rgb(var(--text-primary))] mb-3">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Bewijs per leeruitkomst
                </span>
                <ul className="space-y-2">
                  {learningOutcomes.map((lu) => (
                    <li key={lu.id} className="flex items-center gap-3">
                      <span className={`w-11 shrink-0 text-center px-1.5 py-0.5 rounded-md text-[11px] font-bold border ${LU_COLORS[lu.id]}`}>
                        {lu.code}
                      </span>
                      <span className="h-1.5 flex-1 rounded-full bg-[rgb(var(--border))] overflow-hidden">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                          style={{ width: `${(lu.evidence.length / maxBewijs) * 100}%` }}
                        />
                      </span>
                      <span className="w-5 text-right text-xs font-semibold text-[rgb(var(--text-tertiary))]">
                        {lu.evidence.length}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};
