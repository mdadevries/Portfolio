import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { LinkButton } from './ui.tsx';

export const HeroSection: React.FC = () => {
  const { hero, sprints, projects } = portfolioData;
  const huidigeSprint = sprints.find((s) => s.isCurrent);
  const hoofdproject = projects.find((p) => p.status === 'In ontwikkeling');
  const sprintGepland = huidigeSprint
    ? huidigeSprint.researchStories.stories.length +
        huidigeSprint.userStories.stories.length +
        huidigeSprint.learningStories.stories.length >
      0
    : false;

  return (
    <section id="hero-section" className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-medium text-[rgb(var(--text-muted))] mb-5">{hero.eyebrow}</p>

        {/* Enige H1 van de pagina */}
        <h1
          id="hero-main-title"
          className="font-display text-[2.1rem] sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-[rgb(var(--text-primary))] max-w-4xl"
        >
          {hero.title}
        </h1>

        <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[rgb(var(--text-tertiary))] max-w-2xl">
          {hero.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <LinkButton href="#leeruitkomsten" primary>
            Bewijs per leeruitkomst
            <ArrowRight className="w-4 h-4" />
          </LinkButton>
          <LinkButton href="#sprints">Sprint-overzicht</LinkButton>
          <LinkButton href="#documentatie">Documentatie</LinkButton>
        </div>

        {(huidigeSprint || hoofdproject) && (
          <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--border))] sm:grid-cols-3 max-w-4xl">
            {huidigeSprint && (
              <div className="bg-[rgb(var(--surface))] p-5">
                <dt className="text-xs text-[rgb(var(--text-muted))]">{sprintGepland ? 'Nu bezig met' : 'Volgende sprint'}</dt>
                <dd className="mt-1 text-sm font-semibold text-[rgb(var(--text-primary))]">
                  Sprint {huidigeSprint.sprintNumber} van {sprints.length}
                </dd>
              </div>
            )}
            {hoofdproject && (
              <div className="bg-[rgb(var(--surface))] p-5">
                <dt className="text-xs text-[rgb(var(--text-muted))]">Hoofdproject</dt>
                <dd className="mt-1 text-sm font-semibold text-[rgb(var(--text-primary))]">
                  <a href="#projecten" className="hover:text-cyan-700 dark:hover:text-cyan-300">
                    {hoofdproject.title}
                  </a>
                </dd>
              </div>
            )}
            <div className="bg-[rgb(var(--surface))] p-5">
              <dt className="text-xs text-[rgb(var(--text-muted))]">Opleiding</dt>
              <dd className="mt-1 text-sm font-semibold text-[rgb(var(--text-primary))]">
                {hero.tags[0]}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </section>
  );
};
