import React from 'react';
import type { LucideIcon } from 'lucide-react';

/**
 * Gedeelde bouwstenen: modern maar rustig.
 * Cyaan-naar-indigo als accent, ronde kaarten met zachte schaduw en iconen per onderdeel.
 */

export const Section: React.FC<{
  id: string;
  muted?: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ id, muted = false, className = '', children }) => (
  <section
    id={id}
    className={`relative scroll-mt-20 py-20 md:py-28 border-t border-[rgb(var(--border-subtle))] ${
      muted ? 'bg-[rgb(var(--bg-deep))]' : 'bg-[rgb(var(--bg))]'
    } ${className}`}
  >
    <div className="relative max-w-6xl mx-auto px-5 sm:px-8">{children}</div>
  </section>
);

export const SectionHeader: React.FC<{
  label: string;
  title: string;
  icon: LucideIcon;
  intro?: React.ReactNode;
}> = ({ label, title, icon: Icon, intro }) => (
  <header className="max-w-2xl mb-10 md:mb-14">
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--text-secondary))] shadow-sm mb-4">
      <Icon className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
      {label}
    </span>
    <h2 className="font-display text-3xl sm:text-4xl font-bold text-[rgb(var(--text-primary))] tracking-tight">
      {title}
    </h2>
    {intro && (
      <p className="mt-4 text-base sm:text-lg leading-relaxed text-[rgb(var(--text-tertiary))]">{intro}</p>
    )}
  </header>
);

export const Card: React.FC<{
  className?: string;
  children: React.ReactNode;
  id?: string;
  hover?: boolean;
}> = ({ className = '', children, id, hover = false }) => (
  <div
    id={id}
    className={`rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] shadow-sm shadow-slate-900/5 dark:shadow-black/20 ${
      hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-cyan-500/40' : ''
    } ${className}`}
  >
    {children}
  </div>
);

/** Rond icoon-vlak met een eigen kleur, voor kaartkoppen. */
const ICON_COLORS = {
  cyan: 'bg-cyan-500/10 text-cyan-700 border-cyan-500/25 dark:text-cyan-300',
  indigo: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:text-indigo-300',
  emerald: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:text-emerald-300',
  amber: 'bg-amber-500/10 text-amber-700 border-amber-500/25 dark:text-amber-300',
  rose: 'bg-rose-500/10 text-rose-700 border-rose-500/25 dark:text-rose-300',
};
export type IconColor = keyof typeof ICON_COLORS;

export const IconBadge: React.FC<{ icon: LucideIcon; color?: IconColor; size?: 'sm' | 'md' }> = ({
  icon: Icon,
  color = 'cyan',
  size = 'md',
}) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center rounded-2xl border ${ICON_COLORS[color]} ${
      size === 'sm' ? 'w-8 h-8' : 'w-10 h-10'
    }`}
  >
    <Icon className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
  </span>
);

export const Tag: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-medium border border-[rgb(var(--border))] text-[rgb(var(--text-tertiary))] bg-[rgb(var(--bg))] ${className}`}
  >
    {children}
  </span>
);

const STATUS_STYLES: Record<string, string> = {
  Afgerond: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  'In uitvoering': 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  'In ontwikkeling': 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  'On hold': 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25',
};

const STATUS_DOT: Record<string, string> = {
  Afgerond: 'bg-emerald-500',
  'In uitvoering': 'bg-cyan-500 animate-pulse',
  'In ontwikkeling': 'bg-cyan-500 animate-pulse',
  'On hold': 'bg-amber-500',
};

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${
      STATUS_STYLES[status] || 'text-[rgb(var(--text-tertiary))] bg-[rgb(var(--bg))] border-[rgb(var(--border))]'
    }`}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[status] || 'bg-[rgb(var(--text-faint))]'}`} />
    {status}
  </span>
);

/** Kleur per leeruitkomst, zodat LU-labels overal hetzelfde zijn. */
export const LU_COLORS: Record<string, string> = {
  LU1: 'text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 border-indigo-500/25',
  LU2: 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  LU3: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  LU4: 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25',
  LU5: 'text-rose-700 dark:text-rose-300 bg-rose-500/10 border-rose-500/25',
};

export const LuTag: React.FC<{ lu: string }> = ({ lu }) => (
  <span
    className={`inline-flex px-1.5 py-0.5 rounded-md text-[11px] font-bold border ${
      LU_COLORS[lu] || 'border-[rgb(var(--border))]'
    }`}
  >
    {lu}
  </span>
);

/** Knop-link: de hoofdknop met verloop, de rest rustig met rand. */
export const LinkButton: React.FC<{
  href: string;
  children: React.ReactNode;
  primary?: boolean;
  external?: boolean;
  className?: string;
}> = ({ href, children, primary = false, external, className = '' }) => {
  const isExternal = external ?? /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
        primary
          ? 'px-5 py-3 text-white bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 active:scale-[0.98]'
          : 'px-4 py-2.5 border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--text-secondary))] hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300'
      } ${className}`}
    >
      {children}
    </a>
  );
};

/** Tekstlink in accentkleur, met optioneel icoon erachter. */
export const TextLink: React.FC<{
  href: string;
  children: React.ReactNode;
  icon?: LucideIcon;
  small?: boolean;
}> = ({ href, children, icon: Icon, small = false }) => {
  const external = /^https?:\/\//.test(href) || /\.(pdf|pptx|docx|png|webp)$/.test(href);
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center gap-1 font-semibold text-cyan-700 dark:text-cyan-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors ${
        small ? 'text-xs' : 'text-sm'
      }`}
    >
      {children}
      {Icon && <Icon className={small ? 'w-3 h-3' : 'w-3.5 h-3.5'} />}
    </a>
  );
};
