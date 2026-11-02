import React, { useState } from 'react';
import { 
  Sparkles, 
  Terminal, 
  BrainCircuit, 
  Maximize2,
  Workflow,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  ExternalLink,
  Layers,
  ArrowRight
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { sounds } from '../utils/soundEffects';

interface ProjectsProps {
  onSelectTab?: (tab: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectTab }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'ml' | 'fullstack' | 'frontend' | 'backend'>('all');
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS[0]);
  const [copiedCode, setCopiedCode] = useState(false);

  const filterTabs = [
    { id: 'all', label: 'All', count: PROJECTS.length },
    { id: 'ml', label: 'AI & ML', count: PROJECTS.filter(p => p.category === 'ml').length },
    { id: 'fullstack', label: 'Full-Stack', count: PROJECTS.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', label: 'Frontend', count: PROJECTS.filter(p => p.category === 'frontend').length },
    { id: 'backend', label: 'Backend', count: PROJECTS.filter(p => p.category === 'backend').length },
  ];

  const filteredProjects = selectedFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedFilter);

  const copyActiveCode = () => {
    if (activeProject.codeSnippet) {
      navigator.clipboard.writeText(activeProject.codeSnippet.code);
      setCopiedCode(true);
      sounds.playClick();
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="h-full w-full overflow-hidden p-3 sm:p-5 flex flex-col">
      
      {/* Top Bar: Title & Category Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-3 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-display text-white leading-tight">
              Project Showcase & Explorer
            </h2>
            <p className="text-[11px] font-mono text-cyan-400/80 leading-none">
              Production Full-Stack Applications & Machine Learning Pipelines
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto p-1 bg-[#0a0f1d] border border-white/10 rounded-2xl scrollbar-none">
          {filterTabs.map((tab) => {
            const active = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playClick();
                  setSelectedFilter(tab.id as any);
                  const matching = tab.id === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === tab.id);
                  if (matching.length > 0) setActiveProject(matching[0]);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${
                  active ? 'bg-black/30 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Pane: Left Project Selector | Right Architecture Deep Dive */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0 overflow-hidden">
        
        {/* Left Pane: Project Cards List (Span 5) */}
        <div className="lg:col-span-5 h-full overflow-y-auto pr-1 space-y-2.5 scrollbar-thin">
          {filteredProjects.map((project) => {
            const isSelected = activeProject.id === project.id;
            return (
              <div
                key={project.id}
                onClick={() => {
                  sounds.playClick();
                  setActiveProject(project);
                }}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#0e1628] border-cyan-500/60 shadow-lg shadow-cyan-500/10'
                    : 'bg-[#090d18] border-white/5 hover:border-white/20 hover:bg-[#0c1222]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-cyan-300 border border-cyan-500/20">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[9px] font-mono text-amber-300 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                      Featured
                    </span>
                  )}
                </div>

                <h3 className={`text-sm font-bold font-display ${isSelected ? 'text-cyan-300' : 'text-white'}`}>
                  {project.title}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/5 text-[10px] font-mono">
                  <span className="text-slate-500 truncate max-w-[200px]">
                    {project.techStack.slice(0, 3).join(' • ')}
                  </span>
                  <span className={`flex items-center gap-1 ${isSelected ? 'text-cyan-400 font-semibold' : 'text-slate-500'}`}>
                    <span>View details</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Pane: Selected Project Details & Code (Span 7) */}
        <div className="lg:col-span-7 h-full overflow-y-auto rounded-3xl bg-[#090e1b] border border-cyan-500/25 p-4 sm:p-6 space-y-5 scrollbar-thin">
          
          {/* Header of Active Project */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 uppercase">
                  {activeProject.category}
                </span>
                {activeProject.featured && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    Featured Project
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                {activeProject.title}
              </h3>
              <p className="text-xs font-mono text-cyan-400/90 mt-0.5">
                {activeProject.tagline}
              </p>
            </div>

            {/* Project Quick Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Repo</span>
              </a>

              {activeProject.id === 'employee-attrition-prediction' && onSelectTab && (
                <button
                  onClick={() => {
                    sounds.playClick();
                    onSelectTab('ml-lab');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
                >
                  <BrainCircuit className="w-3.5 h-3.5" />
                  <span>Test In ML Simulator</span>
                </button>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {activeProject.metrics.map((m, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
                <span className="text-[10px] font-mono text-slate-500 block truncate">{m.label}</span>
                <span className="text-sm font-bold font-display text-white text-gradient-cyan block mt-0.5">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* Detailed Narrative */}
          <div>
            <h4 className="text-xs font-bold font-display text-white uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              Architecture & Problem Solve
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {activeProject.fullDescription}
            </p>
          </div>

          {/* Architecture Pipeline Flow */}
          {activeProject.architectureOverview && (
            <div className="p-3.5 rounded-2xl bg-[#070b14] border border-cyan-500/20">
              <span className="text-[10px] font-mono font-semibold text-cyan-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                <Workflow className="w-3 h-3" />
                Pipeline Dataflow
              </span>
              <p className="text-[11px] font-mono text-slate-300 leading-relaxed bg-black/40 p-2.5 rounded-xl border border-white/5">
                {activeProject.architectureOverview}
              </p>
            </div>
          )}

          {/* Key Features List */}
          <div>
            <span className="text-xs font-bold font-display text-white uppercase tracking-wider mb-2 block flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Key Capabilities
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeProject.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300 p-2 rounded-xl bg-slate-900/40 border border-white/5">
                  <CheckCircle2 className="w-3 h-3 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Snippet Box */}
          {activeProject.codeSnippet && (
            <div>
              <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/5">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{activeProject.codeSnippet.filename}</span>
                </div>
                <button
                  onClick={copyActiveCode}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-slate-300 hover:text-white transition-colors"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <pre className="p-3.5 rounded-2xl bg-[#050810] border border-white/10 font-mono text-[11px] text-slate-300 overflow-x-auto leading-relaxed">
                <code>{activeProject.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="pt-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1.5">
              Technologies Used
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeProject.techStack.map((tech, idx) => (
                <span key={idx} className="px-2.5 py-0.5 rounded-lg bg-slate-800 border border-white/10 text-slate-300 text-[11px] font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
