import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { Section, SectionHeader, Card, StatusBadge, LuTag } from './ui.tsx';

export const ProjectsSection: React.FC = () => {
  const { projects } = portfolioData;

  return (
    <Section id="projecten">
      <SectionHeader
        label="Projecten"
        title="Wat ik bouw"
        intro="De oplossingen die ik tijdens de minor heb gebouwd of nog bouw. De details per sprint staan in het sprint-overzicht."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Card
            key={project.id}
            id={`project-card-${project.id}`}
            className={`p-6 flex flex-col ${i === 0 ? 'md:col-span-2 lg:p-8' : ''}`}
          >
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <StatusBadge status={project.status} />
              <span className="text-xs text-[rgb(var(--text-muted))]">{project.sprint}</span>
            </div>

            <h3
              className={`font-display font-bold tracking-tight text-[rgb(var(--text-primary))] ${
                i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
            >
              {project.title}
            </h3>
            <p
              className={`mt-3 text-sm leading-relaxed text-[rgb(var(--text-tertiary))] ${
                i === 0 ? 'sm:text-base max-w-3xl' : ''
              }`}
            >
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-1.5">
              {project.learningOutcomes.map((lu) => (
                <LuTag key={lu} lu={lu} />
              ))}
              {project.techStack.length > 0 && (
                <span className="ml-1 text-xs text-[rgb(var(--text-muted))]">{project.techStack.join(' · ')}</span>
              )}
            </div>

            {(project.demoUrl || project.docsUrl || project.note) && (
              <div className="mt-auto pt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
                  >
                    Bekijk de website <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.docsUrl && (
                  <a
                    href={project.docsUrl}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
                  >
                    Bekijk de documentatie <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.note && <span className="text-xs text-[rgb(var(--text-muted))]">{project.note}</span>}
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
};
