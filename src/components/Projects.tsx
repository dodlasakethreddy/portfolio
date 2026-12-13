import React, { Suspense, lazy, useMemo, useState } from 'react';
import { ArrowUpRight, BrainCircuit, Layers, Sparkles } from 'lucide-react';
import { PROJECTS, Project } from '../data';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GithubIcon } from './Icons';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

const AttritionSimulator = lazy(() =>
  import('./AttritionSimulator').then((m) => ({ default: m.AttritionSimulator }))
);

const FILTERS: { id: 'all' | Project['category']; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ml', label: 'AI & ML' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
];

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | Project['category']>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reducedMotion = useReducedMotion();

  const filteredProjects = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const jumpToSimulator = () => {
    const el = document.getElementById('attrition-simulator');
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header + Filter Controls */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold">
                <Layers className="w-3.5 h-3.5" />
                Selected Work
              </span>
              <h2
                id="projects-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary"
              >
                Projects &amp; Interactive ML Lab
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-secondary">
                Hover cards to preview metrics and architecture, click any project to inspect its implementation, or test the live Employee Attrition model below.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-bg-secondary border border-line-subtle"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                      active
                        ? 'bg-accent-primary-soft text-accent-primary border border-line-strong font-semibold'
                        : 'text-ink-secondary hover:text-ink-primary border border-transparent'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 12-Column Responsive Project Grid */}
        <div
          key={filter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="animate-fade-slide-up h-full"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <TiltCard className="group p-6 h-full flex flex-col justify-between">
                <div>
                  {/* Category + Featured Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold uppercase bg-accent-primary-soft text-accent-primary border border-line-strong">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-emerald font-medium">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Clickable Card Title */}
                  <h3 className="font-display text-lg sm:text-xl font-bold text-ink-primary group-hover:text-accent-primary transition-colors">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left focus-visible:underline"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {project.description}
                  </p>

                  {/* Hover Preview: Metrics & Architecture Snapshot */}
                  <div className="mt-4 p-3 rounded-xl bg-bg-elevated/70 border border-line-subtle transition-all duration-300 opacity-90 group-hover:opacity-100 group-hover:border-line-strong">
                    <div className="grid grid-cols-2 gap-2">
                      {project.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <span className="block font-mono text-[10px] text-ink-muted">
                            {m.label}
                          </span>
                          <span className="block font-display text-xs font-bold text-ink-primary">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Stack & Actions */}
                <div className="mt-6 pt-4 border-t border-line-subtle space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-bg-elevated border border-line-subtle font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent-primary link-underline"
                    >
                      <span>Inspect Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.id === 'employee-attrition-prediction' && (
                        <button
                          type="button"
                          onClick={jumpToSimulator}
                          title="Try Live Attrition Simulator"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-accent-primary-soft border border-line-strong text-accent-primary font-mono text-[11px] font-semibold hover:opacity-85 transition-opacity"
                        >
                          <BrainCircuit className="w-3.5 h-3.5" />
                          <span>Simulate</span>
                        </button>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="p-2 rounded-lg bg-bg-elevated border border-line-subtle text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </article>
          ))}
        </div>

        {/* Lazy-loaded Employee Attrition Interactive Simulator */}
        <Reveal delayMs={100}>
          <Suspense
            fallback={
              <div className="surface-card p-8 text-center font-mono text-xs text-ink-muted">
                Loading interactive Employee Attrition simulator...
              </div>
            }
          >
            <AttritionSimulator />
          </Suspense>
        </Reveal>
      </div>

      {/* Lazy-loaded Project Detail Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onJumpToSimulator={jumpToSimulator}
          />
        </Suspense>
      )}
    </section>
  );
};
