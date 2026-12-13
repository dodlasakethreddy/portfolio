import React, { useEffect, useState } from 'react';
import { ArrowRight, Award, BrainCircuit, Check, Copy, Download, MapPin } from 'lucide-react';
import { MARQUEE_TECH, PERSONAL_INFO, STATS } from '../data';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticButton, MagneticLink } from './MagneticButton';
import { TiltCard } from './TiltCard';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState(PERSONAL_INFO.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Role typewriter effect (respects prefers-reduced-motion)
  useEffect(() => {
    if (reducedMotion) {
      setTypedRole(PERSONAL_INFO.roles[0]);
      return;
    }

    const currentRole = PERSONAL_INFO.roles[roleIndex];
    const speed = isDeleting ? 35 : 65;

    if (!isDeleting && typedRole === currentRole) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), 1800);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && typedRole === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
      return;
    }

    const timer = window.setTimeout(() => {
      const nextLength = isDeleting ? typedRole.length - 1 : typedRole.length + 1;
      setTypedRole(currentRole.slice(0, nextLength));
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedRole, isDeleting, roleIndex, reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const copyProfileSnippet = () => {
    const snippet = `const developer = {
  name: "${PERSONAL_INFO.name}",
  education: "${PERSONAL_INFO.degree}",
  institution: "${PERSONAL_INFO.collegeShort}",
  duration: "${PERSONAL_INFO.duration}",
  cgpa: "${PERSONAL_INFO.cgpa}",
  location: "${PERSONAL_INFO.location}"
};`;
    navigator.clipboard.writeText(snippet);
    setCopiedSnippet(true);
    window.setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Staggered Editorial Hero (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Eyebrow badge */}
            <div
              className="flex flex-wrap items-center gap-2.5 animate-fade-slide-up"
              style={{ animationDelay: '60ms' }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-emerald-soft border border-accent-emerald/30 text-accent-emerald font-mono text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
                {PERSONAL_INFO.status}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-secondary border border-line-subtle text-ink-secondary font-mono text-xs">
                <MapPin className="w-3.5 h-3.5 text-accent-primary" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Name with Text-Mask Reveal */}
            <div className="space-y-2">
              <div className="overflow-hidden">
                <p
                  className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-accent-primary font-semibold animate-mask-reveal"
                  style={{ animationDelay: '120ms' }}
                >
                  {PERSONAL_INFO.collegeShort} • B.Tech CSE (2024–2028)
                </p>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-primary leading-[1.08]">
                <span className="block overflow-hidden">
                  <span
                    className="block animate-mask-reveal"
                    style={{ animationDelay: '180ms' }}
                  >
                    {PERSONAL_INFO.name}
                  </span>
                </span>
              </h1>
            </div>

            {/* Role Typewriter */}
            <div
              className="flex items-center gap-2.5 text-lg sm:text-2xl font-display font-medium text-ink-secondary min-h-[2.25rem] animate-fade-slide-up"
              style={{ animationDelay: '260ms' }}
            >
              <span className="text-ink-muted font-mono text-sm sm:text-base">{'>'}</span>
              <span className="text-ink-primary font-semibold">{typedRole}</span>
              <span
                aria-hidden="true"
                className="w-0.5 h-6 bg-accent-primary inline-block animate-pulse"
              />
            </div>

            {/* Tagline & Academic Highlight */}
            <p
              className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl animate-fade-slide-up"
              style={{ animationDelay: '340ms' }}
            >
              {PERSONAL_INFO.tagline}{' '}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-accent-emerald-soft border border-accent-emerald/30 text-accent-emerald font-mono text-xs font-semibold align-middle">
                <Award className="w-3.5 h-3.5" />
                CGPA {PERSONAL_INFO.cgpa}
              </span>
            </p>

            {/* Staggered CTA Buttons */}
            <div
              className="flex flex-wrap items-center gap-3 pt-2 animate-fade-slide-up"
              style={{ animationDelay: '420ms' }}
            >
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent-primary text-white dark:text-slate-950 font-semibold text-sm shadow-glow hover:opacity-95 transition-opacity"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticLink
                href="#attrition-simulator"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('attrition-simulator');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-bg-secondary border border-line-subtle hover:border-line-strong text-ink-primary font-medium text-sm transition-colors"
              >
                <BrainCircuit className="w-4 h-4 text-accent-primary" />
                <span>Attrition Simulator</span>
              </MagneticLink>

              <MagneticButton
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-bg-secondary border border-line-subtle hover:border-line-strong text-ink-secondary hover:text-ink-primary font-medium text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Resume</span>
              </MagneticButton>
            </div>

            {/* Stats Summary Row */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-line-subtle animate-fade-slide-up"
              style={{ animationDelay: '500ms' }}
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <div className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-ink-secondary">{stat.label}</div>
                  <div className="text-[11px] font-mono text-ink-muted line-clamp-1">
                    {stat.subtext}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Profile Specification Card (5 cols) */}
          <div
            className="lg:col-span-5 animate-fade-slide-up"
            style={{ animationDelay: '320ms' }}
          >
            <TiltCard className="p-0" maxTiltDeg={4}>
              <div className="flex items-center justify-between px-4 py-3 border-b border-line-subtle bg-bg-elevated/60">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs text-ink-muted">profile.ts</span>
                </div>
                <button
                  type="button"
                  onClick={copyProfileSnippet}
                  aria-label="Copy profile snippet"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-bg-secondary border border-line-subtle text-[11px] font-mono text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  {copiedSnippet ? (
                    <>
                      <Check className="w-3 h-3 text-accent-emerald" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                <div className="text-ink-muted select-none mb-2">// Single source of truth</div>
                <pre className="text-ink-secondary">
                  <code>
                    <span className="text-accent-secondary">export const</span>{' '}
                    <span className="text-accent-primary font-semibold">developer</span> = {'{\n'}
                    {'  '}name: <span className="text-accent-emerald">"{PERSONAL_INFO.name}"</span>,{'\n'}
                    {'  '}degree: <span className="text-accent-emerald">"{PERSONAL_INFO.degree}"</span>,{'\n'}
                    {'  '}college: <span className="text-accent-emerald">"{PERSONAL_INFO.collegeShort}"</span>,{'\n'}
                    {'  '}duration: <span className="text-accent-emerald">"{PERSONAL_INFO.duration}"</span>,{'\n'}
                    {'  '}cgpa: <span className="text-accent-amber font-bold">"{PERSONAL_INFO.cgpa}"</span>,{'\n'}
                    {'  '}location: <span className="text-accent-emerald">"{PERSONAL_INFO.location}"</span>,{'\n'}
                    {'  '}focus: [<span className="text-accent-emerald">"Full-Stack"</span>,{' '}
                    <span className="text-accent-emerald">"AI / ML"</span>]{'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>

              <div className="px-5 py-3 border-t border-line-subtle bg-bg-elevated/40 flex items-center justify-between text-[11px] font-mono text-ink-muted">
                <span>TypeScript • React • Python</span>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-accent-primary font-medium"
                >
                  @dodlasakethreddy
                </a>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Tech Stack Scrolling Marquee */}
        <div
          aria-label="Core technologies"
          className="mt-16 pt-8 border-t border-line-subtle marquee-track overflow-hidden relative"
        >
          <div className="flex w-max marquee-content animate-marquee gap-3">
            {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="px-4 py-1.5 rounded-full bg-bg-secondary border border-line-subtle font-mono text-xs text-ink-secondary whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
