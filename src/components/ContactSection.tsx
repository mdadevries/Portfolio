import React from 'react';
import { Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { Section, SectionHeader, LinkButton } from './ui.tsx';

export const ContactSection: React.FC = () => {
  const { contact } = portfolioData;

  return (
    <Section id="contact" muted>
      <SectionHeader
        label="Contact"
        title="Vragen of feedback?"
        intro="Heb je een vraag over een leeruitkomst, een project of mijn onderzoek? Stuur me gerust een mail."
      />

      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <dl className="grid gap-5 sm:grid-cols-3 sm:gap-10 text-sm">
          <div>
            <dt className="text-xs text-[rgb(var(--text-muted))]">E-mail</dt>
            <dd className="mt-1 font-semibold text-[rgb(var(--text-primary))] break-all">
              <a href={`mailto:${contact.email}`} className="hover:text-cyan-700 dark:hover:text-cyan-300">
                {contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[rgb(var(--text-muted))]">Opleiding</dt>
            <dd className="mt-1 font-semibold text-[rgb(var(--text-primary))]">
              {contact.programme}, {contact.institution}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[rgb(var(--text-muted))]">Plaats</dt>
            <dd className="mt-1 font-semibold text-[rgb(var(--text-primary))]">{contact.location}</dd>
          </div>
        </dl>

        <LinkButton href={`mailto:${contact.email}`} primary external={false} className="self-start sm:self-auto">
          <Mail className="w-4 h-4" />
          Mail Max
        </LinkButton>
      </div>

      {(contact.socialLinks.linkedinUrl || contact.socialLinks.githubUrl) && (
        <div className="mt-6 flex gap-4 text-sm">
          {contact.socialLinks.linkedinUrl && (
            <a href={contact.socialLinks.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-700 dark:text-cyan-400">
              LinkedIn
            </a>
          )}
          {contact.socialLinks.githubUrl && (
            <a href={contact.socialLinks.githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-700 dark:text-cyan-400">
              GitHub
            </a>
          )}
        </div>
      )}
    </Section>
  );
};
