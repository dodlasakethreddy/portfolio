import React, { useState, useEffect } from 'react';
import { 
  GitBranch, 
  Clock, 
  Volume2, 
  VolumeX, 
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
    <footer className="h-8 bg-[#070A12] border-t border-white/[0.08] px-4 sm:px-6 flex items-center justify-between text-[11px] font-mono text-slate-400 select-none z-40 flex-shrink-0">
      
      {/* ─── Left: Status Telemetry ─── */}
      <div className="flex items-center gap-2.5">
        <span className="text-[#06B6D4] font-semibold flex items-center gap-1">
          main
        </span>

        <span className="text-slate-700">|</span>

        <div className="flex items-center gap-1.5 text-emerald-400">
          <GitBranch className="w-3 h-3 text-[#10B981]" />
          <span className="text-slate-400">view:</span>
          <span className="text-emerald-400 font-medium capitalize">
            {activeTab === 'education' ? 'Education' : activeTab}
          </span>
        </div>

        <span className="text-slate-700 hidden sm:inline">|</span>

        <span className="text-slate-400 hidden sm:inline">
          NIAT CSE '28 • CGPA 9.20
        </span>
      </div>

      {/* ─── Center: Key-binding Tips ─── */}
      <div className="hidden lg:flex items-center gap-4 text-slate-400 text-[10px]">
        <span><strong className="text-slate-300 font-mono">[1-7]</strong> Navigate</span>
        <span><strong className="text-slate-300 font-mono">[Tab]</strong> Cycle</span>
        <span><strong className="text-slate-300 font-mono">[Esc]</strong> Menu</span>
      </div>

      {/* ─── Right: Audio, Time & Ready ─── */}
      <div className="flex items-center gap-3">
        
        {/* SFX Status */}
        <button
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
          className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[#06B6D4] animate-pulse" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-slate-500" />
          )}
          <span className="text-[10px]">{soundEnabled ? 'SFX On' : 'SFX Off'}</span>
        </button>

        <span className="text-slate-700">|</span>

        {/* Live IST Clock */}
        <div className="flex items-center gap-1 text-slate-300">
          <span>{localTime || '03:34:15 AM'}</span>
          <span className="text-slate-500 text-[10px]">IST</span>
        </div>

        <span className="text-slate-700">|</span>

        {/* Ready Indicator */}
        <div className="flex items-center gap-1.5 text-[#10B981]">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="text-[10px] font-semibold">Ready</span>
        </div>

      </div>

    </footer>
  );
};
