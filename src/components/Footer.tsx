import React from 'react';
import { ArrowUp, FileText, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GithubIcon, LinkedinIcon } from './Icons';
import { MagneticButton } from './MagneticButton';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const reducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-line-subtle bg-bg-secondary/70 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-line-subtle">
          <div className="md:col-span-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-accent-primary-soft border border-line-strong flex items-center justify-center font-mono font-bold text-xs text-accent-primary">
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display font-bold text-base text-ink-primary">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-ink-secondary max-w-md leading-relaxed">
              {PERSONAL_INFO.tagline}
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {PERSONAL_INFO.college} • {PERSONAL_INFO.duration} • CGPA {PERSONAL_INFO.cgpa}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted font-semibold">
              Sections
            </h3>
            <ul className="space-y-1.5 text-sm text-ink-secondary">
              {[
                { href: '#about', label: 'About' },
                { href: '#skills', label: 'Skills' },
                { href: '#projects', label: 'Projects' },
                { href: '#attrition-simulator', label: 'Attrition Simulator' },
                { href: '#contact', label: 'Contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline hover:text-ink-primary transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted font-semibold">
              Links
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-bg-elevated border border-line-subtle text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-bg-elevated border border-line-subtle text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-bg-elevated border border-line-subtle text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-bg-elevated border border-line-subtle text-xs font-mono text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
          <span>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. {PERSONAL_INFO.location}.
          </span>
          <MagneticButton
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-bg-elevated border border-line-subtle text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
};
