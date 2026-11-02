import React, { useState } from 'react';
import { 
  Sparkles, 
  Terminal, 
  BrainCircuit, 
  Maximize2
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { sounds } from '../utils/soundEffects';

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'ml' | 'fullstack' | 'frontend' | 'backend'>('all');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: PROJECTS.length },
    { id: 'ml', label: 'Machine Learning & AI', count: PROJECTS.filter(p => p.category === 'ml').length },
    { id: 'fullstack', label: 'Full-Stack SaaS', count: PROJECTS.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', label: 'Frontend & Canvas', count: PROJECTS.filter(p => p.category === 'frontend').length },
    { id: 'backend', label: 'Backend & APIs', count: PROJECTS.filter(p => p.category === 'backend').length },
  ];

  const filteredProjects = selectedFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
            Featured <span className="text-gradient-cyan">Projects</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            Real-world systems, end-to-end full-stack platforms, and machine learning pipelines engineered with clean code and high performance.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12 overflow-x-auto pb-2 scrollbar-none">
          {filterTabs.map((tab) => {
            const active = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playClick();
                  setSelectedFilter(tab.id as any);
                }}
                className={`px-4 py-2 rounded-2xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/20'
                    : 'bg-[#0a0f1d] border border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  active ? 'bg-black/30 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isML = project.category === 'ml';
            return (
              <div
                key={project.id}
                className="rounded-3xl bg-[#090d18] border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between shadow-xl group hover:-translate-y-1 overflow-hidden"
              >
                {/* Card Top / Category Tag */}
                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-white/5 text-cyan-300 border border-cyan-500/20">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Metrics Pill Grid */}
                <div className="px-6 py-4">
                  <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-900/60 border border-white/5">
                    {project.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx} className="text-center">
                        <span className="text-[10px] font-mono text-slate-500 block truncate">{m.label}</span>
                        <span className="text-xs font-bold font-display text-white text-gradient-cyan block mt-0.5">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="px-6 pb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-white/5 text-slate-400">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Bottom / Actions */}
                <div className="p-4 bg-[#060a14] border-t border-white/5 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      sounds.playModal();
                      setActiveModalProject(project);
                    }}
                    className="flex-1 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-white/5 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Deep Dive</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    title="GitHub Repository"
                    className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-white/5 text-slate-300 hover:text-white transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      onClick={() => sounds.playClick()}
                      title="Live Interactive Demo"
                      className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/25 transition-colors"
                    >
                      <BrainCircuit className="w-4 h-4" />
                    </a>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Interactive Project Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
