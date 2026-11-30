import React from 'react';
import { portfolioData } from '../data/portfolioData.ts';

export const Footer: React.FC = () => {
  const { student } = portfolioData;

  return (
    <footer id="main-footer" className="border-t border-[rgb(var(--border-subtle))] bg-[rgb(var(--bg-deep))]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[rgb(var(--text-muted))]">
        <p>
          © {student.year} {student.fullName} · {student.study}, {student.institution}
        </p>
        <a href="#" className="font-semibold text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--text-primary))]">
          Naar boven ↑
        </a>
      </div>
    </footer>
  );
};
