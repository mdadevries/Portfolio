import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.ts';
import { ThemeToggle } from './ThemeToggle.tsx';

const NAV_LINKS = [
  { label: 'Over mij', id: 'over-mij' },
  { label: 'Leeruitkomsten', id: 'leeruitkomsten' },
  { label: 'Onderzoek', id: 'onderzoek' },
  { label: 'Projecten', id: 'projecten' },
  { label: 'Documentatie', id: 'documentatie' },
  { label: 'Sprints', id: 'sprints' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const pos = window.scrollY + 160;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= pos) current = link.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="navbar-header"
      className={`fixed inset-x-0 top-0 z-50 bg-[rgb(var(--bg))]/90 backdrop-blur-md transition-colors ${
        scrolled ? 'border-b border-[rgb(var(--border))]' : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a id="nav-logo-link" href="#" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-cyan-700 dark:bg-cyan-500 text-white dark:text-slate-950 text-xs font-bold flex items-center justify-center">
            {portfolioData.student.initials}
          </span>
          <span className="text-sm font-bold text-[rgb(var(--text-primary))]">{portfolioData.student.fullName}</span>
        </a>

        <nav id="desktop-nav-links" className="hidden lg:flex items-center gap-1" aria-label="Hoofdmenu">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              id={`nav-link-${link.id}`}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                active === link.id
                  ? 'text-cyan-700 dark:text-cyan-300'
                  : 'text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--text-primary))]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]"
            aria-label={open ? 'Sluit menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-dropdown"
          className="lg:hidden border-t border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-5 py-3"
          aria-label="Hoofdmenu"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={`block py-2.5 text-base font-medium ${
                active === link.id ? 'text-cyan-700 dark:text-cyan-300' : 'text-[rgb(var(--text-secondary))]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
