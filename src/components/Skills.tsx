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
import { sounds } from '../utils/soundEffects';

// Icon resolver helper
const renderSkillIcon = (iconName: string) => {
  const iconProps = { className: "w-4 h-4" };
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
    <div className="h-full w-full overflow-y-auto px-4 py-4 sm:px-6 md:py-6 scrollbar-thin">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-indigo/10 border border-neon-indigo/30 text-neon-indigo-bright text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5 text-neon-indigo-bright" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Skills & <span className="text-gradient-indigo">Technologies</span>
          </h2>
          <p className="mt-1 text-slate-400 max-w-2xl text-xs sm:text-sm">
            25+ programming languages, frameworks, predictive machine learning libraries, and databases.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-6">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto p-1 bg-navy-800 border border-white/10 rounded-2xl scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(cat.id);
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-electric-cyan to-neon-indigo text-white font-semibold shadow-md shadow-electric-cyan/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${
                    active ? 'bg-navy-950/50 text-white' : 'bg-navy-700 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. YOLO, React)..."
              className="w-full pl-9 pr-3 py-1.5 bg-navy-800 border border-white/10 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-electric-cyan transition-colors font-mono"
            />
          </div>

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pb-6">
          {filteredSkills.map((skill, index) => {
            const isHighlight = skill.highlight;
            return (
              <div
                key={index}
                className={`p-3.5 rounded-2xl bg-navy-800 border transition-all duration-200 group flex flex-col justify-between ${
                  isHighlight
                    ? 'border-electric-cyan/20 hover:border-electric-cyan/50 hover:shadow-lg hover:shadow-electric-cyan/10'
                    : 'border-white/5 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 ${
                      isHighlight
                        ? 'bg-electric-cyan/15 border border-electric-cyan/30 text-electric-cyan'
                        : 'bg-navy-700 border border-white/5 text-slate-300'
                    }`}>
                      {renderSkillIcon(skill.iconName)}
                    </div>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                      {skill.experienceLevel}
                    </span>
                  </div>

                  <h3 className="font-semibold text-xs text-white group-hover:text-electric-cyan transition-colors font-display">
                    {skill.name}
                  </h3>
                  <p className="text-[10px] font-mono text-slate-500 capitalize mt-0.5">
                    {skill.category === 'aiml' ? 'AI / ML' : skill.category}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="mt-3 pt-2.5 border-t border-white/5">
                  <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 mb-1">
                    <span>Proficiency</span>
                    <span className="text-electric-cyan">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-navy-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isHighlight
                          ? 'bg-gradient-to-r from-electric-cyan to-neon-indigo'
                          : 'bg-slate-500 group-hover:bg-electric-cyan'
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
          <div className="py-12 text-center text-slate-400 font-mono text-xs">
            No technical skills matching "{searchQuery}". Try searching for Python, React, Scikit-learn, etc.
          </div>
        )}

      </div>
    </div>
  );
};
