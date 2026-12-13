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
  ChevronRight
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
    { id: 'overview', label: 'Home', keyNum: '1' },
    { id: 'about', label: 'About', keyNum: '2' },
    { id: 'skills', label: 'Skills', keyNum: '3' },
    { id: 'projects', label: 'Projects', keyNum: '4' },
    { id: 'ml-lab', label: 'ML Lab', keyNum: '5', badge: 'AI' },
    { id: 'education', label: 'Education', keyNum: '6' },
    { id: 'contact', label: 'Contact', keyNum: '7' },
  ];

  const handleTabClick = (tabId: string) => {
    sounds.playClick();
    onSelectTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="h-14 w-full bg-[#0B0F19]/95 backdrop-blur-md border-b border-cyan-500/20 px-4 flex items-center justify-between select-none z-50 flex-shrink-0 shadow-lg">
      
      {/* ─── Left: Brand Logo ─── */}
      <div 
        onClick={() => handleTabClick('overview')}
        className="flex items-center gap-2.5 cursor-pointer group"
      >
        <div className="relative w-8 h-8 rounded-lg bg-slate-900 border border-cyan-500/40 flex items-center justify-center font-mono font-bold text-cyan-400 text-xs group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.4)] transition-all">
          SR
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono font-bold text-sm text-white tracking-wide">SR</span>
          <span className="text-slate-600 font-mono">|</span>
          <span className="font-sans font-medium text-xs text-slate-300 hidden sm:inline">Saketh Reddy</span>
        </div>
      </div>

      {/* ─── Center: Sleek App Command Bar Track ─── */}
      <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full">
        {navTabs.map((tab, idx) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`relative px-3.5 py-1 rounded-full text-xs transition-all duration-200 flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#06B6D4] text-[#070A12] border border-[#22D3EE] font-bold shadow-[0_0_20px_rgba(6,182,212,0.6)]'
                  : 'bg-[#0E1628]/80 text-slate-300 border border-white/10 hover:text-white hover:border-white/25 font-medium'
              }`}
            >
              <span className={`font-mono text-[10px] ${isActive ? 'text-[#070A12] font-extrabold' : 'text-slate-400'}`}>
                {idx + 1}
              </span>
              <span className={isActive ? 'text-[#070A12]/60 font-bold' : 'text-slate-500'}>›</span>
              <span>{tab.label}</span>
              {tab.badge && !isActive && (
                <span className="ml-0.5 px-1.5 py-0.2 text-[8px] font-extrabold rounded-full uppercase bg-[#6366F1]/20 text-[#818CF8] border border-[#6366F1]/40">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* ─── Right: Actions & Tools ─── */}
      <div className="hidden sm:flex items-center gap-2">
        {/* Command Menu Button */}
        <button
          onClick={() => {
            sounds.playClick();
            onOpenCommand();
          }}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all shadow-sm"
        >
          <Command className="w-3.5 h-3.5 text-cyan-400" />
          <span>Ctrl+K</span>
        </button>

        {/* Audio Toggle */}
        <button
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
          className={`p-1.5 rounded-lg border transition-all ${
            soundEnabled
              ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.3)]'
              : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* GitHub */}
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sounds.playClick()}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-white transition-all"
        >
          <GithubIcon className="w-4 h-4" />
        </a>

        {/* Resume */}
        <button
          onClick={() => {
            sounds.playModal();
            onOpenResume();
          }}
          className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center gap-1.5 text-white"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Resume</span>
        </button>
      </div>

      {/* ─── Mobile Toggles ─── */}
      <div className="flex lg:hidden items-center gap-2">
        <button
          onClick={() => {
            sounds.playClick();
            onOpenCommand();
          }}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400"
        >
          <Command className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            sounds.playClick();
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* ─── Mobile Menu Drawer ─── */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-14 left-0 right-0 p-4 bg-[#0B0F19]/98 border-b border-cyan-500/20 backdrop-blur-xl shadow-2xl flex flex-col gap-2 z-50">
          <div className="grid grid-cols-2 gap-2">
            {navTabs.map((tab, idx) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-all text-left ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-800'
                  }`}
                >
                  <span className="font-mono text-[10px] text-cyan-400">{idx + 1}</span>
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
          <div className="pt-2 border-t border-slate-800 flex gap-2">
            <button
              onClick={() => {
                sounds.playModal();
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      )}

    </header>
  );
};