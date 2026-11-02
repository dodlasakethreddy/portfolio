import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Search, 
  Terminal, 
  Cpu, 
  Code2, 
  Server, 
  Database, 
  Layers, 
  BrainCircuit, 
  Brain, 
  Eye, 
  Crosshair, 
  Cloud, 
  GitCommit, 
  Zap, 
  Filter, 
  TrendingUp,
  Activity,
  GitFork,
  GitBranch,
  Maximize2,
  Share2,
  MessageSquareCode,
  Binary,
  Table,
  BarChart3,
  FileCode2,
  Send,
  HardDrive,
  Workflow,
  FileSpreadsheet,
  Palette,
  Boxes,
  Layout,
  Atom,
  FileCode
} from 'lucide-react';
import { GithubIcon, FigmaIcon } from './Icons';
import { SKILLS } from '../data/portfolioData';
import { SkillItem } from '../types/portfolio';
import { sounds } from '../utils/soundEffects';

// Icon resolver helper
const renderSkillIcon = (iconName: string) => {
  const iconProps = { className: "w-5 h-5" };
  switch (iconName) {
    case 'Terminal': return <Terminal {...iconProps} />;
    case 'Cpu': return <Cpu {...iconProps} />;
    case 'Code2': return <Code2 {...iconProps} />;
    case 'Server': return <Server {...iconProps} />;
    case 'Database': return <Database {...iconProps} />;
    case 'Atom': return <Atom {...iconProps} />;
    case 'FileCode': return <FileCode {...iconProps} />;
    case 'Layout': return <Layout {...iconProps} />;
    case 'Palette': return <Palette {...iconProps} />;
    case 'Sparkles': return <Sparkles {...iconProps} />;
    case 'Boxes': return <Boxes {...iconProps} />;
    case 'Layers': return <Layers {...iconProps} />;
    case 'Workflow': return <Workflow {...iconProps} />;
    case 'FileSpreadsheet': return <FileSpreadsheet {...iconProps} />;
    case 'FolderGit2': return <Database {...iconProps} />;
    case 'Cloud': return <Cloud {...iconProps} />;
    case 'BrainCircuit': return <BrainCircuit {...iconProps} />;
    case 'Brain': return <Brain {...iconProps} />;
    case 'TrendingUp': return <TrendingUp {...iconProps} />;
    case 'Activity': return <Activity {...iconProps} />;
    case 'GitFork': return <GitFork {...iconProps} />;
    case 'GitBranch': return <GitBranch {...iconProps} />;
    case 'Maximize2': return <Maximize2 {...iconProps} />;
    case 'Share2': return <Share2 {...iconProps} />;
    case 'Eye': return <Eye {...iconProps} />;
    case 'Crosshair': return <Crosshair {...iconProps} />;
    case 'MessageSquareCode': return <MessageSquareCode {...iconProps} />;
    case 'Binary': return <Binary {...iconProps} />;
    case 'Table': return <Table {...iconProps} />;
    case 'Filter': return <Filter {...iconProps} />;
    case 'BarChart3': return <BarChart3 {...iconProps} />;
    case 'GitCommit': return <GitCommit {...iconProps} />;
    case 'Github': return <GithubIcon {...iconProps} />;
    case 'FileCode2': return <FileCode2 {...iconProps} />;
    case 'Send': return <Send {...iconProps} />;
    case 'Figma': return <FigmaIcon {...iconProps} />;
    case 'Zap': return <Zap {...iconProps} />;
    case 'HardDrive': return <HardDrive {...iconProps} />;
    default: return <Code2 {...iconProps} />;
  }
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Skills', count: SKILLS.length },
    { id: 'aiml', label: 'AI & Machine Learning', count: SKILLS.filter(s => s.category === 'aiml').length },
    { id: 'languages', label: 'Languages', count: SKILLS.filter(s => s.category === 'languages').length },
    { id: 'frontend', label: 'Frontend', count: SKILLS.filter(s => s.category === 'frontend').length },
    { id: 'backend', label: 'Backend & APIs', count: SKILLS.filter(s => s.category === 'backend').length },
    { id: 'databases', label: 'Databases', count: SKILLS.filter(s => s.category === 'databases').length },
    { id: 'tools', label: 'Dev Tools', count: SKILLS.filter(s => s.category === 'tools').length },
  ];

  const filteredSkills = useMemo(() => {
    return SKILLS.filter(skill => {
      const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
      const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="skills" className="py-24 relative bg-[#04060c]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
            Skills & <span className="text-gradient-violet">Technologies</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            A comprehensive overview of programming languages, machine learning frameworks, full-stack tools, and databases I leverage to build production-grade solutions.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto p-1.5 bg-[#0a0f1d] border border-white/10 rounded-2xl scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(cat.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold shadow-md shadow-cyan-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    active ? 'bg-black/30 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. YOLO, React)..."
              className="w-full pl-10 pr-4 py-2 bg-[#0a0f1d] border border-white/10 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredSkills.map((skill, index) => {
            const isHighlight = skill.highlight;
            return (
              <div
                key={index}
                className={`p-4 rounded-2xl bg-[#090d18] border transition-all duration-200 group flex flex-col justify-between ${
                  isHighlight
                    ? 'border-cyan-500/20 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-500/10'
                    : 'border-white/5 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                      isHighlight
                        ? 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-400'
                        : 'bg-slate-800/80 border border-white/5 text-slate-300'
                    }`}>
                      {renderSkillIcon(skill.iconName)}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-400 border border-white/5">
                      {skill.experienceLevel}
                    </span>
                  </div>

                  <h3 className="font-semibold text-sm text-white group-hover:text-cyan-300 transition-colors font-display">
                    {skill.name}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 capitalize mt-0.5">
                    {skill.category === 'aiml' ? 'AI / ML' : skill.category}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="mt-4 pt-3 border-t border-white/5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>Proficiency</span>
                    <span className="text-cyan-400">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800/80 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isHighlight
                          ? 'bg-gradient-to-r from-cyan-400 to-violet-500'
                          : 'bg-slate-500 group-hover:bg-cyan-400'
                      }`}
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="py-16 text-center text-slate-400 font-mono text-sm">
            No technical skills matching "{searchQuery}". Try searching for Python, React, Scikit-learn, etc.
          </div>
        )}

      </div>
    </section>
  );
};
