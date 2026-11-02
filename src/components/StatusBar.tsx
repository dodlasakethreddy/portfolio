import React, { useState, useEffect } from 'react';
import { 
  GitBranch, 
  Terminal, 
  Clock, 
  CheckCircle2, 
  Volume2, 
  VolumeX, 
  Command, 
  Sparkles,
  Award
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface StatusBarProps {
  activeTab: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommand: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  activeTab,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
}) => {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setLocalTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="h-8 bg-[#04060c] border-t border-cyan-500/20 px-3 sm:px-4 flex items-center justify-between text-[11px] font-mono text-slate-400 select-none z-40 flex-shrink-0">
      
      {/* Left side: Branch & Active Tab */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-cyan-400">
          <GitBranch className="w-3.5 h-3.5" />
          <span className="font-semibold">main</span>
        </div>

        <span className="text-slate-700 hidden sm:inline">|</span>

        <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
          <Terminal className="w-3 h-3 text-cyan-400" />
          <span className="text-slate-500">view:</span>
          <span className="text-cyan-300 capitalize font-medium">{activeTab}</span>
        </div>

        <span className="text-slate-700 hidden md:inline">|</span>

        <div className="hidden md:flex items-center gap-1.5 text-emerald-400">
          <Award className="w-3 h-3 text-emerald-400" />
          <span>NIAT CSE '28 • CGPA 10.00</span>
        </div>
      </div>

      {/* Center: Keyboard Navigation Hints */}
      <div className="hidden lg:flex items-center gap-2 text-slate-500 text-[10px]">
        <span>Press</span>
        <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-white/10 text-cyan-300 font-bold">1-7</kbd>
        <span>to switch tabs</span>
        <span className="text-slate-700">•</span>
        <button
          onClick={() => {
            sounds.playClick();
            onOpenCommand();
          }}
          className="flex items-center gap-1 text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-white/10 text-slate-300 font-bold">Ctrl K</kbd>
          <span>Command Menu</span>
        </button>
      </div>

      {/* Right side: Time, Audio & Status */}
      <div className="flex items-center gap-3">
        
        {/* Audio Toggle in Status Bar */}
        <button
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
          className="flex items-center gap-1 hover:text-cyan-300 transition-colors"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-slate-500" />
          )}
          <span className="text-[10px] hidden sm:inline">{soundEnabled ? 'SFX On' : 'SFX Off'}</span>
        </button>

        <span className="text-slate-700">|</span>

        {/* Live IST Clock */}
        <div className="flex items-center gap-1 text-slate-300">
          <Clock className="w-3 h-3 text-violet-400" />
          <span className="font-semibold text-slate-200">{localTime || 'IST'}</span>
          <span className="text-slate-500 text-[9px] hidden sm:inline">IST</span>
        </div>

        <span className="text-slate-700 hidden sm:inline">|</span>

        {/* Ready indicator */}
        <div className="hidden sm:flex items-center gap-1.5 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px]">Ready</span>
        </div>

      </div>

    </footer>
  );
};
