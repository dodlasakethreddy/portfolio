import React from 'react';
import { Award, BookOpen, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { EDUCATION, EDUCATION_MILESTONES, PERSONAL_INFO } from '../data';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

export const About: React.FC = () => {
  const bioParagraphs = PERSONAL_INFO.bio.split(/\n\s*\n/).filter(Boolean);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              About & Education
            </span>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary"
            >
              Engineering foundations built on curiosity and rigor.
            </h2>
          </div>
        </Reveal>

        {/* 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Narrative Bio (7 cols) */}
          <Reveal delayMs={60} className="lg:col-span-7">
            <TiltCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent-primary-soft border border-line-strong flex items-center justify-center text-accent-primary">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-primary">
                      Background & Focus
                    </h3>
                    <p className="font-mono text-xs text-ink-muted">{PERSONAL_INFO.title}</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {bioParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-line-subtle flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent-primary" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="text-accent-emerald font-semibold">
                  {PERSONAL_INFO.status}
                </span>
              </div>
            </TiltCard>
          </Reveal>

          {/* Featured NIAT Education Spotlight (5 cols) */}
          <Reveal delayMs={140} className="lg:col-span-5">
            <TiltCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-accent-emerald-soft border border-accent-emerald/30 flex items-center justify-center text-accent-emerald">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-emerald-soft border border-accent-emerald/30 text-accent-emerald font-mono text-xs font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    CGPA {PERSONAL_INFO.cgpa}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-ink-primary">
                  {EDUCATION.institution}
                </h3>
                <p className="text-sm font-medium text-accent-primary mt-1">
                  {EDUCATION.degree}
                </p>
                <p className="font-mono text-xs text-ink-muted mt-1">
                  {EDUCATION.duration} • {EDUCATION.location}
                </p>

                <ul className="mt-5 space-y-2 text-xs sm:text-sm text-ink-secondary">
                  {EDUCATION.details.slice(0, 3).map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-line-subtle">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2.5">
                  Core Coursework
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded-lg bg-bg-elevated border border-line-subtle text-[11px] font-mono text-ink-secondary"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Academic Milestones Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          {EDUCATION_MILESTONES.map((milestone, idx) => (
            <Reveal key={milestone.institution} delayMs={idx * 80}>
              <TiltCard className="p-5 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {milestone.period}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                        milestone.isCurrent
                          ? 'bg-accent-emerald-soft text-accent-emerald border border-accent-emerald/30'
                          : 'bg-bg-elevated text-ink-secondary border border-line-subtle'
                      }`}
                    >
                      {milestone.status}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-ink-primary">
                    {milestone.institution}
                  </h3>
                  <p className="text-xs text-ink-secondary mt-1">{milestone.degree}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-line-subtle flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-accent-primary">
                    {milestone.grade}
                  </span>
                  {milestone.gradeSubtext && (
                    <span className="font-mono text-[11px] text-ink-muted">
                      {milestone.gradeSubtext}
                    </span>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
