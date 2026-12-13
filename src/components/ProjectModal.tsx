import React, { useEffect, useState } from 'react';
import {
  BrainCircuit,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Layers,
  Workflow,
  X,
} from 'lucide-react';
import { Project } from '../data';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onJumpToSimulator: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onJumpToSimulator,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const copySnippet = () => {
    if (!project.codeSnippet) return;
    navigator.clipboard.writeText(project.codeSnippet.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-3xl bg-bg-secondary border border-line-strong shadow-card-hover overflow-hidden my-auto animate-modal-in"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-bg-elevated/70 border-b border-line-subtle flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-primary" />
            <span className="font-mono text-xs uppercase tracking-wider text-accent-primary font-semibold">
              Project Architecture &amp; Details
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="p-2 rounded-xl bg-bg-secondary border border-line-subtle text-ink-secondary hover:text-ink-primary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold uppercase bg-accent-primary-soft text-accent-primary border border-line-strong">
                {project.category}
              </span>
              {project.featured && (
                <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold bg-accent-emerald-soft text-accent-emerald border border-accent-emerald/30">
                  Featured
                </span>
              )}
            </div>

            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-ink-primary"
            >
              {project.title}
            </h2>
            <p className="font-mono text-xs sm:text-sm text-accent-primary mt-1.5">
              {project.tagline}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3.5 rounded-2xl bg-bg-elevated/70 border border-line-subtle"
              >
                <span className="block font-mono text-[11px] text-ink-muted">
                  {metric.label}
                </span>
                <span className="block font-display text-base sm:text-lg font-bold text-ink-primary mt-0.5">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink-muted mb-2 inline-flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent-primary" />
              Overview
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Architecture Flow */}
          {project.architectureOverview && (
            <div className="p-4 rounded-2xl bg-bg-elevated/60 border border-line-subtle">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-primary mb-2 inline-flex items-center gap-2">
                <Workflow className="w-4 h-4" />
                Pipeline &amp; Architecture
              </h3>
              <p className="font-mono text-xs text-ink-secondary leading-relaxed">
                {project.architectureOverview}
              </p>
            </div>
          )}

          {/* Key Features */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink-muted mb-3 inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-emerald" />
              Key Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-bg-elevated/50 border border-line-subtle text-xs text-ink-secondary"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent-primary flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Snippet */}
          {project.codeSnippet && (
            <div>
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-line-subtle">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                  <Code2 className="w-4 h-4 text-accent-primary" />
                  {project.codeSnippet.filename}
                </span>
                <button
                  type="button"
                  onClick={copySnippet}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-bg-elevated border border-line-subtle text-xs font-mono text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent-emerald" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 rounded-2xl bg-bg-elevated/80 border border-line-subtle font-mono text-xs text-ink-secondary overflow-x-auto leading-relaxed">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2">
              Technology Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-bg-elevated border border-line-subtle font-mono text-xs text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-line-subtle flex flex-wrap items-center justify-between gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bg-elevated border border-line-subtle hover:border-line-strong text-ink-primary text-xs font-semibold transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View Repository</span>
            </a>

            {project.id === 'employee-attrition-prediction' && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToSimulator();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <BrainCircuit className="w-4 h-4" />
                <span>Open Interactive Simulator</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
