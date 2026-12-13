import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Atom,
  BarChart3,
  Binary,
  Boxes,
  Brain,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Crosshair,
  Database,
  Eye,
  FileCode,
  FileCode2,
  FileSpreadsheet,
  Filter,
  GitBranch,
  GitCommit,
  GitFork,
  HardDrive,
  Layers,
  Layout,
  Maximize2,
  MessageSquareCode,
  Network,
  Palette,
  Search,
  Send,
  Server,
  Share2,
  Sparkles,
  Table,
  Terminal,
  TrendingUp,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import { SKILLS, SkillItem } from '../data';
import { FigmaIcon, GithubIcon } from './Icons';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const CATEGORIES: { id: 'all' | SkillItem['category']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'aiml', label: 'AI & ML' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'tools', label: 'Tools' },
];

function renderSkillIcon(iconName: string) {
  const props = { className: 'w-4 h-4', 'aria-hidden': true as const };
  switch (iconName) {
    case 'Terminal': return <Terminal {...props} />;
    case 'Cpu': return <Cpu {...props} />;
    case 'Code2': return <Code2 {...props} />;
    case 'Server': return <Server {...props} />;
    case 'Database': return <Database {...props} />;
    case 'Atom': return <Atom {...props} />;
    case 'FileCode': return <FileCode {...props} />;
    case 'Layout': return <Layout {...props} />;
    case 'Palette': return <Palette {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'Boxes': return <Boxes {...props} />;
    case 'Layers': return <Layers {...props} />;
    case 'Network': return <Network {...props} />;
    case 'Workflow': return <Workflow {...props} />;
    case 'FileSpreadsheet': return <FileSpreadsheet {...props} />;
    case 'FolderGit2': return <Database {...props} />;
    case 'Cloud': return <Cloud {...props} />;
    case 'BrainCircuit': return <BrainCircuit {...props} />;
    case 'Brain': return <Brain {...props} />;
    case 'TrendingUp': return <TrendingUp {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'GitFork': return <GitFork {...props} />;
    case 'GitBranch': return <GitBranch {...props} />;
    case 'Maximize2': return <Maximize2 {...props} />;
    case 'Share2': return <Share2 {...props} />;
    case 'Eye': return <Eye {...props} />;
    case 'Crosshair': return <Crosshair {...props} />;
    case 'MessageSquareCode': return <MessageSquareCode {...props} />;
    case 'Binary': return <Binary {...props} />;
    case 'Table': return <Table {...props} />;
    case 'Filter': return <Filter {...props} />;
    case 'BarChart3': return <BarChart3 {...props} />;
    case 'GitCommit': return <GitCommit {...props} />;
    case 'Github': return <GithubIcon {...props} />;
    case 'FileCode2': return <FileCode2 {...props} />;
    case 'Send': return <Send {...props} />;
    case 'Figma': return <FigmaIcon {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'HardDrive': return <HardDrive {...props} />;
    default: return <Code2 {...props} />;
  }
}

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillItem['category']>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sliding active tab indicator via transform
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState({ x: 0, width: 0, ready: false });

  useEffect(() => {
    const updateIndicator = () => {
      const activeBtn = tabRefs.current[selectedCategory];
      const track = trackRef.current;
      if (!activeBtn || !track) return;
      const trackRect = track.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      setIndicator({
        x: btnRect.left - trackRect.left + track.scrollLeft,
        width: btnRect.width,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: SKILLS.length };
    SKILLS.forEach((s) => {
      counts[s.category] = (counts[s.category] ?? 0) + 1;
    });
    return counts;
  }, []);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SKILLS.filter((skill) => {
      const matchesCat = selectedCategory === 'all' || skill.category === selectedCategory;
      const matchesSearch = !q || skill.name.toLowerCase().includes(q) || skill.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Technical Stack
              </span>
              <h2
                id="skills-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary"
              >
                Skills &amp; Technologies
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-secondary">
                Core languages, full-stack frameworks, databases, and machine learning tooling from my engineering work.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                aria-label="Filter technical skills"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (e.g. Python, React)..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-bg-secondary border border-line-subtle text-sm text-ink-primary placeholder:text-ink-muted focus:border-line-strong focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear skill search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-ink-muted hover:text-ink-primary"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Animated Category Filter Tabs */}
        <Reveal delayMs={80}>
          <div
            ref={trackRef}
            role="tablist"
            aria-label="Skill categories"
            className="relative flex items-center gap-1 p-1.5 rounded-2xl bg-bg-secondary border border-line-subtle overflow-x-auto mb-8"
          >
            {indicator.ready && (
              <div
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 left-0 rounded-xl bg-accent-primary-soft border border-line-strong transition-transform duration-300 ease-out pointer-events-none"
                style={{
                  width: `${indicator.width}px`,
                  transform: `translate3d(${indicator.x}px, 0, 0)`,
                }}
              />
            )}

            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[cat.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative z-10 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                    isActive ? 'text-accent-primary font-semibold' : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-bg-elevated text-ink-muted">
                    {categoryCounts[cat.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Skills Grid with Animated Filter Transitions */}
        {filteredSkills.length > 0 ? (
          <div
            key={`${selectedCategory}-${searchQuery}`}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5"
          >
            {filteredSkills.map((skill, idx) => (
              <div
                key={`${skill.category}-${skill.name}`}
                className="animate-fade-slide-up"
                style={{ animationDelay: `${Math.min(idx * 22, 260)}ms` }}
              >
                <TiltCard className="p-4 h-full flex flex-col justify-between" maxTiltDeg={6}>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                          skill.highlight
                            ? 'bg-accent-primary-soft border-line-strong text-accent-primary'
                            : 'bg-bg-elevated border-line-subtle text-ink-secondary'
                        }`}
                      >
                        {renderSkillIcon(skill.iconName)}
                      </div>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-bg-elevated border border-line-subtle text-ink-muted">
                        {skill.experienceLevel}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-sm text-ink-primary">
                      {skill.name}
                    </h3>
                    <p className="font-mono text-[11px] text-ink-muted mt-0.5 capitalize">
                      {skill.category === 'aiml' ? 'AI / ML' : skill.category}
                    </p>
                  </div>

                  {/* Proficiency bar using transform: scaleX */}
                  <div className="mt-4 pt-3 border-t border-line-subtle">
                    <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted mb-1.5">
                      <span>Proficiency</span>
                      <span className="text-accent-primary font-semibold">{skill.proficiency}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-bg-elevated overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent-primary origin-left transition-transform duration-500 ease-out"
                        style={{ transform: `scaleX(${skill.proficiency / 100})` }}
                      />
                    </div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        ) : (
          <div className="surface-card p-10 text-center">
            <p className="font-mono text-sm text-ink-muted">
              No skills matching "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-accent-primary-soft text-accent-primary font-mono text-xs font-semibold hover:opacity-80 transition-opacity"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
