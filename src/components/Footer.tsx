import React from 'react';
import { 
  ArrowUp, 
  Terminal, 
  Mail, 
  Heart, 
  Sparkles,
  Code2
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    sounds.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#03050a] pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5">
          
          {/* Brand info (Span 5) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-cyan-400 text-sm">
                SR
              </div>
              <span className="font-display font-bold text-base text-white">
                Dodla Saketh Reddy
              </span>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Software Developer & Full-Stack Engineer passionate about artificial intelligence, predictive ML pipelines, and high-performance web systems.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs font-mono text-cyan-400/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>NxtWave Institute of Advanced Technologies (NIAT) • 10.00 CGPA</span>
            </div>
          </div>

          {/* Quick links (Span 3) */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-3">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <a href="#about" onClick={() => sounds.playClick()} className="hover:text-cyan-300 transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#skills" onClick={() => sounds.playClick()} className="hover:text-cyan-300 transition-colors">
                  Technical Skills (25+)
                </a>
              </li>
              <li>
                <a href="#ml-demo" onClick={() => sounds.playClick()} className="hover:text-cyan-300 transition-colors">
                  Employee Attrition Simulator
                </a>
              </li>
              <li>
                <a href="#projects" onClick={() => sounds.playClick()} className="hover:text-cyan-300 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#education" onClick={() => sounds.playClick()} className="hover:text-cyan-300 transition-colors">
                  Education & Academic Standing
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Contact (Span 4) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-3">
              Connect & Profile
            </h4>
            <div className="flex flex-wrap gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-xs text-slate-300 hover:text-white flex items-center gap-2 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 text-cyan-400" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => sounds.playClick()}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-xs text-slate-300 hover:text-white flex items-center gap-2 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-violet-400" />
                <span>Email Me</span>
              </a>

              <button
                onClick={() => {
                  sounds.playModal();
                  onOpenResume();
                }}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-xs text-slate-300 hover:text-white flex items-center gap-2 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Resume / CV</span>
              </button>
            </div>

            <p className="text-[11px] font-mono text-slate-500 pt-2">
              Vikarabad, Telangana, India • Asia/Kolkata (IST)
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} Dodla Saketh Reddy. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>React 18 + TypeScript + Tailwind</span>
            </span>

            <button
              onClick={scrollToTop}
              title="Back to Top"
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors flex items-center gap-1"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="text-[11px]">Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
