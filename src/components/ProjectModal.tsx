import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Layers, 
  Cpu, 
  Code2, 
  CheckCircle2, 
  Copy, 
  Check, 
  BarChart, 
  Workflow 
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types/portfolio';
import { sounds } from '../utils/soundEffects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const copySnippet = () => {
    if (project.codeSnippet) {
      navigator.clipboard.writeText(project.codeSnippet.code);
      setCopied(true);
      sounds.playClick();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl rounded-3xl bg-[#090e1a] border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#0d1424] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-400" />
            <span className="text-xs font-mono uppercase text-cyan-400 font-semibold tracking-wider">
              Project Deep Dive & Architecture
            </span>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Title & Tagline */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 uppercase">
                {project.category}
              </span>
              {project.featured && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  Featured
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
              {project.title}
            </h2>
            <p className="text-sm font-mono text-cyan-400/90 mt-1">
              {project.tagline}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                <span className="text-[11px] font-mono text-slate-400 block">{m.label}</span>
                <span className="text-lg font-bold font-display text-white text-gradient-cyan mt-0.5 block">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Detailed Overview
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Architecture Overview */}
          {project.architectureOverview && (
            <div className="p-4 rounded-2xl bg-[#0c1220] border border-cyan-500/20">
              <h3 className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Workflow className="w-4 h-4" />
                Pipeline & Architecture
              </h3>
              <p className="text-xs font-mono text-slate-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5">
                {project.architectureOverview}
              </p>
            </div>
          )}

          {/* Key Features List */}
          <div>
            <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Key Capabilities & Engineering Solves
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 p-2.5 rounded-xl bg-slate-900/40 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Snippet */}
          {project.codeSnippet && (
            <div>
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  <span>{project.codeSnippet.filename}</span>
                </div>
                <button
                  onClick={copySnippet}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-2xl bg-[#050810] border border-white/10 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-slate-800/80 border border-white/10 text-slate-200 text-xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className="px-5 py-2.5 rounded-xl bg-slate-800 border border-white/10 hover:border-cyan-400 text-white font-medium text-xs flex items-center gap-2 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View GitHub Repository</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                onClick={() => {
                  sounds.playClick();
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                <span>Try Live Interactive Simulator</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
