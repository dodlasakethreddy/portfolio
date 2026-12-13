import React, { useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { Theme } from '../hooks/useTheme';
import { GithubIcon } from './Icons';

interface NavProps {
  activeSection: string;
  scrollProgress: number;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const Nav: React.FC<NavProps> = ({
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
  onOpenResume,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-nav border-b border-line-subtle">
      {/* Scroll progress indicator (transform: scaleX only) */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-primary origin-left will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-3 group focus-visible:rounded-lg"
          aria-label={`${PERSONAL_INFO.name} — Back to top`}
        >
          <span className="w-9 h-9 rounded-xl bg-accent-primary-soft border border-line-strong flex items-center justify-center font-mono font-bold text-sm text-accent-primary transition-transform duration-200 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <div className="hidden sm:flex flex-col">
            <span className="font-display font-bold text-sm tracking-tight text-ink-primary leading-none">
              {PERSONAL_INFO.name}
            </span>
            <span className="font-mono text-[11px] text-ink-muted mt-1 leading-none">
              {PERSONAL_INFO.collegeShort} • CGPA {PERSONAL_INFO.cgpa}
            </span>
          </div>
        </a>

        {/* Desktop navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-accent-primary bg-accent-primary-soft'
                    : 'text-ink-secondary hover:text-ink-primary hover:bg-bg-subtle'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-xl border border-line-subtle bg-bg-secondary text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-line-subtle bg-bg-secondary text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent-primary text-white dark:text-slate-950 font-semibold text-xs tracking-wide hover:opacity-90 transition-opacity"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-line-subtle bg-bg-secondary text-ink-primary"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-line-subtle bg-bg-secondary/95 backdrop-blur-lg px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-primary-soft text-accent-primary'
                      : 'text-ink-secondary hover:text-ink-primary hover:bg-bg-subtle'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-line-subtle flex items-center gap-2">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-line-subtle text-xs font-medium text-ink-primary"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-accent-primary text-white dark:text-slate-950 text-xs font-semibold"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
