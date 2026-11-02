import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Terminal, 
  User, 
  Layers, 
  BrainCircuit, 
  GraduationCap, 
  Mail, 
  FileText, 
  Sparkles, 
  X, 
  ArrowRight,
  Copy,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onSelectTab: (tab: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onSelectTab,
  soundEnabled,
  onToggleSound,
}) => {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAction = (callback: () => void) => {
    sounds.playClick();
    callback();
    onClose();
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    sounds.playSuccess();
    setTimeout(() => {
      setCopiedEmail(false);
      onClose();
    }, 1200);
  };

  const fireConfetti = () => {
    sounds.playSuccess();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    onClose();
  };

  const items = [
    { label: 'Overview & Developer CLI (1)', tab: 'overview', icon: Terminal, category: 'Workspace' },
    { label: 'About Dodla Saketh Reddy (2)', tab: 'about', icon: User, category: 'Biography' },
    { label: 'Technical Skills Matrix (3)', tab: 'skills', icon: Layers, category: 'Capabilities' },
    { label: 'Live Employee Attrition ML Lab (4)', tab: 'ml-lab', icon: BrainCircuit, category: 'Machine Learning' },
    { label: 'Featured Projects Explorer (5)', tab: 'projects', icon: Terminal, category: 'Projects' },
    { label: 'Academic Standing & Coursework (6)', tab: 'education', icon: GraduationCap, category: 'Education' },
    { label: 'Get in Touch / Dispatch (7)', tab: 'contact', icon: Mail, category: 'Contact' },
  ];

  const filteredItems = items.filter(i => 
    i.label.toLowerCase().includes(query.toLowerCase()) ||
    i.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-xl rounded-2xl bg-[#0b101c] border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-[#0e1424]">
          <Search className="w-4 h-4 text-cyan-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or switch tab..."
            className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none font-mono"
          />
          <button
            onClick={onClose}
            className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Results list */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1 scrollbar-thin">
          
          <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500">
            Quick Actions
          </div>

          {/* Quick Resume */}
          <button
            onClick={() => handleAction(onOpenResume)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-300 transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>View & Download Interactive Resume</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </button>

          {/* Copy Email */}
          <button
            onClick={copyEmail}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-300 transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-violet-400" />
              <span>Copy Email ({PERSONAL_INFO.email})</span>
            </div>
            {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 opacity-50" />}
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleSound();
              sounds.playClick();
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-300 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Toggle Audio SFX ({soundEnabled ? 'Enabled' : 'Muted'})</span>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">{soundEnabled ? 'Turn OFF' : 'Turn ON'}</span>
          </button>

          {/* Confetti Easter Egg */}
          <button
            onClick={fireConfetti}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-300 transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Surprise Celebration (Confetti Blast)</span>
            </div>
            <span className="text-[10px] font-mono text-amber-400">✨ Party</span>
          </button>

          <div className="px-3 pt-2.5 pb-1 text-[10px] font-mono uppercase tracking-wider text-slate-500">
            Workspace Tabs
          </div>

          {filteredItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  handleAction(() => onSelectTab(item.tab));
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.label}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {item.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-[#090d16] border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>Navigate with 1-7 • Enter to select</span>
          <span className="text-cyan-400">ESC to close</span>
        </div>

      </div>
    </div>
  );
};
