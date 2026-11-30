import React from 'react';
import { Mail, MessageSquare, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { Section, SectionHeader, LinkButton, Card, IconBadge } from './ui.tsx';

export const ContactSection: React.FC = () => {
  const { contact } = portfolioData;

  return (
    <Section id="contact">
      <SectionHeader
        label="Contact"
        icon={MessageSquare}
        title="Vragen of feedback?"
        intro="Heb je een vraag over een leeruitkomst, een project of de documentatie? Stuur me gerust een mail."
      />

      <Card className="relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <dl className="grid gap-5 sm:grid-cols-3 sm:gap-8 text-sm">
            <div className="flex items-start gap-3">
              <IconBadge icon={Mail} color="cyan" size="sm" />
              <div>
                <dt className="text-xs text-[rgb(var(--text-muted))]">E-mail</dt>
                <dd className="mt-0.5 font-semibold text-[rgb(var(--text-primary))] break-all">
                  <a href={`mailto:${contact.email}`} className="hover:text-cyan-700 dark:hover:text-cyan-300">
                    {contact.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <IconBadge icon={GraduationCap} color="indigo" size="sm" />
              <div>
                <dt className="text-xs text-[rgb(var(--text-muted))]">Opleiding</dt>
                <dd className="mt-0.5 font-semibold text-[rgb(var(--text-primary))]">
                  {contact.programme}, {contact.institution}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <IconBadge icon={MapPin} color="emerald" size="sm" />
              <div>
                <dt className="text-xs text-[rgb(var(--text-muted))]">Plaats</dt>
                <dd className="mt-0.5 font-semibold text-[rgb(var(--text-primary))]">{contact.location}</dd>
              </div>
            </div>
          </dl>

          <LinkButton href={`mailto:${contact.email}`} primary external={false} className="self-start lg:self-auto">
            <Mail className="w-4 h-4" />
            Mail Max
          </LinkButton>
        </div>
      </Card>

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
