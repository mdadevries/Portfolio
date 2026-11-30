import React from 'react';

/**
 * Gedeelde bouwstenen voor een rustige, consistente opmaak.
 * Eén accentkleur (cyaan), dunne randen, geen verlopen of zware schaduwen.
 */

export const Section: React.FC<{
  id: string;
  muted?: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ id, muted = false, className = '', children }) => (
  <section
    id={id}
    className={`scroll-mt-20 py-20 md:py-24 border-t border-[rgb(var(--border-subtle))] ${
      muted ? 'bg-[rgb(var(--bg-deep))]' : 'bg-[rgb(var(--bg))]'
    } ${className}`}
  >
    <div className="max-w-6xl mx-auto px-5 sm:px-8">{children}</div>
  </section>
);

export const SectionHeader: React.FC<{
  label: string;
  title: string;
  intro?: React.ReactNode;
}> = ({ label, title, intro }) => (
  <header className="max-w-2xl mb-10 md:mb-12">
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-400 mb-3">
      {label}
    </p>
    <h2 className="font-display text-3xl sm:text-4xl font-bold text-[rgb(var(--text-primary))] tracking-tight">
      {title}
    </h2>
    {intro && (
      <p className="mt-4 text-base sm:text-lg leading-relaxed text-[rgb(var(--text-tertiary))]">
        {intro}
      </p>
    )}
  </header>
);

export const Card: React.FC<{ className?: string; children: React.ReactNode; id?: string }> = ({
  className = '',
  children,
  id,
}) => (
  <div
    id={id}
    className={`rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] ${className}`}
  >
    {children}
  </div>
);

export const Tag: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border border-[rgb(var(--border))] text-[rgb(var(--text-tertiary))] bg-[rgb(var(--bg))] ${className}`}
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
  'In uitvoering': 'bg-cyan-500',
  'In ontwikkeling': 'bg-cyan-500',
  'On hold': 'bg-amber-500',
};

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${
      STATUS_STYLES[status] ||
      'text-[rgb(var(--text-tertiary))] bg-[rgb(var(--bg))] border-[rgb(var(--border))]'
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

export const LuTag: React.FC<{ lu: string; href?: string }> = ({ lu, href }) => {
  const cls = `inline-flex px-1.5 py-0.5 rounded-md text-[11px] font-bold border ${
    LU_COLORS[lu] || 'border-[rgb(var(--border))]'
  }`;
  return href ? (
    <a href={href} className={`${cls} hover:opacity-80`}>
      {lu}
    </a>
  ) : (
    <span className={cls}>{lu}</span>
  );
};

/** Link-knop in de stijl van de site: rustig, met accentkleur. */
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
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
        primary
          ? 'px-4 py-2.5 bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400'
          : 'px-3 py-1.5 border border-[rgb(var(--border))] text-[rgb(var(--text-secondary))] hover:border-cyan-600/50 hover:text-cyan-700 dark:hover:text-cyan-300'
      } ${className}`}
    >
      {children}
    </a>
  );
};
