import React, { useState } from 'react';
import { 
  Terminal, 
  FileText, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  Command, 
  BrainCircuit,
  Layers,
  GraduationCap,
  Mail,
  User,
  Sparkles
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { sounds } from '../utils/soundEffects';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenCommand,
  onOpenResume,
  soundEnabled,
  onToggleSound,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navTabs = [
    { id: 'overview', label: 'Overview', keyNum: '1', icon: Terminal },
    { id: 'about', label: 'About', keyNum: '2', icon: User },
    { id: 'skills', label: 'Skills', keyNum: '3', icon: Layers },
    { id: 'ml-lab', label: 'ML Simulator', keyNum: '4', icon: BrainCircuit, badge: 'Live AI' },
    { id: 'projects', label: 'Projects', keyNum: '5', icon: Terminal },
    { id: 'education', label: 'Education', keyNum: '6', icon: GraduationCap },
    { id: 'contact', label: 'Contact', keyNum: '7', icon: Mail },
  ];

  const handleTabClick = (tabId: string) => {
    sounds.playClick();
    onSelectTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="h-14 bg-[#05070e]/95 backdrop-blur-md border-b border-cyan-500/15 px-3 sm:px-6 flex items-center justify-between select-none z-40 flex-shrink-0 shadow-md shadow-black/40">
      
      {/* Left: Brand Monogram & Name */}
      <div 
        onClick={() => handleTabClick('overview')}
        className="flex items-center gap-2.5 cursor-pointer group"
      >
        <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 via-violet-500/20 to-transparent border border-cyan-500/40 flex items-center justify-center font-mono font-bold text-cyan-400 group-hover:border-cyan-300 transition-colors shadow-sm shadow-cyan-500/20">
          <span className="text-xs tracking-wider">SR</span>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-75" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-400" />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-xs sm:text-sm tracking-tight text-white group-hover:text-cyan-300 transition-colors leading-tight">
            Dodla Saketh Reddy
          </span>
          <span className="text-[10px] font-mono text-cyan-400/80 tracking-wide flex items-center gap-1.5 leading-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            NIAT CSE '28
          </span>
        </div>
      </div>

      {/* Center: Desktop Navigation Tabs (Tabs with Keyboard Numbers) */}
      <nav className="hidden lg:flex items-center gap-1 bg-[#090e1b] border border-white/10 rounded-full px-2 py-1 shadow-inner">
        {navTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`relative px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                isActive
                  ? 'text-cyan-200 bg-cyan-500/20 border border-cyan-500/40 shadow-sm shadow-cyan-500/20 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className={`text-[9px] font-mono font-bold px-1 py-0.2 rounded ${
                isActive ? 'bg-cyan-400/20 text-cyan-300' : 'text-slate-600'
              }`}>
                {tab.keyNum}
              </span>
              <Icon className="w-3.5 h-3.5 opacity-80" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="px-1.5 py-0.2 text-[8px] font-bold rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-white animate-pulse">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Right: Actions (Command, Sound, Resume, GitHub) */}
      <div className="hidden sm:flex items-center gap-2">
        
        {/* Command Palette Button */}
        <button
          onClick={() => {
            sounds.playClick();
            onOpenCommand();
          }}
          title="Open Command Palette (Ctrl+K)"
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 text-xs font-mono flex items-center gap-1.5 transition-all"
        >
          <Command className="w-3 h-3 text-cyan-400" />
          <span className="text-[10px] text-slate-400">Ctrl K</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
          className={`p-1.5 rounded-lg border transition-all ${
            soundEnabled
              ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
              : 'bg-slate-900 border-white/10 text-slate-400 hover:text-slate-200'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
        </button>

        {/* GitHub Link */}
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sounds.playClick()}
          title="GitHub Profile"
          className="p-1.5 rounded-lg bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-all"
        >
          <GithubIcon className="w-3.5 h-3.5" />
        </a>

        {/* Resume Button */}
        <button
          onClick={() => {
            sounds.playModal();
            onOpenResume();
          }}
          className="relative group px-3 py-1 rounded-lg overflow-hidden font-medium text-xs text-white transition-all shadow-sm flex items-center gap-1.5"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 opacity-90 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 flex items-center gap-1 font-semibold text-[11px]">
            <FileText className="w-3 h-3" />
            Resume
          </span>
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex sm:hidden items-center gap-2">
        <button
          onClick={() => {
            sounds.playClick();
            onOpenCommand();
          }}
          className="p-1.5 rounded-lg bg-slate-900 border border-white/10 text-cyan-400"
        >
          <Command className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => {
            sounds.playClick();
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="p-1.5 rounded-lg bg-slate-900 border border-white/10 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden absolute top-14 left-0 right-0 p-4 bg-[#0b0f19]/95 border-b border-cyan-500/20 backdrop-blur-xl shadow-2xl flex flex-col gap-1.5 animate-fadeIn z-50">
          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-mono text-slate-400">
            <span>Select Workspace Tab</span>
            <button
              onClick={onToggleSound}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 text-[11px] text-cyan-300"
            >
              {soundEnabled ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
              <span>{soundEnabled ? 'SFX On' : 'SFX Off'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors text-left ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                      : 'bg-slate-900/60 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 mt-1 border-t border-white/10 flex gap-2">
            <button
              onClick={() => {
                sounds.playModal();
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-medium text-xs flex items-center justify-center gap-2"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </button>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-800 border border-white/10 text-white flex items-center justify-center"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

    </header>
  );
};
