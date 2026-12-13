import React from 'react';
import { 
  GraduationCap, 
  Award, 
  MapPin, 
  Sparkles, 
  Target, 
  Brain, 
  Code, 
  CheckCircle2, 
  ArrowUpRight,
  Flame
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

interface AboutProps {
  onSelectTab?: (tab: string) => void;
}

export const About: React.FC<AboutProps> = ({ onSelectTab }) => {
  return (
    <div className="h-full w-full overflow-y-auto px-4 py-4 sm:px-6 md:py-6 scrollbar-thin hud-grid">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5 text-electric-cyan" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            About <span className="text-gradient-cyan">Dodla Saketh Reddy</span>
          </h2>
          <p className="mt-2 text-slate-400 max-w-2xl text-xs sm:text-sm">
            Bridging algorithmic intelligence, modern full-stack development, and real-world problem solving.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Card 1: Main Story & Philosophy (Span 8) */}
          <div className="md:col-span-8 p-6 sm:p-7 rounded-3xl bg-navy-800 card-surface border border-white/10 hover:border-electric-cyan/30 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-electric-cyan/5 rounded-full blur-3xl group-hover:bg-electric-cyan/10 transition-all pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 border border-electric-cyan/30 flex items-center justify-center text-electric-cyan">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-display text-white">Engineering Philosophy</h3>
                <p className="text-xs font-mono text-electric-cyan">Passionate Builder & Lifelong Learner</p>
              </div>
            </div>

            <div className="space-y-3.5 text-slate-300 leading-relaxed text-xs sm:text-sm font-normal">
              <p>
                I am a <strong className="text-white">Computer Science and Engineering</strong> student passionate about software development, full-stack web development, machine learning, and artificial intelligence.
              </p>
              <p>
                I enjoy building <strong className="text-electric-cyan">practical applications</strong>, solving programming problems, exploring new technologies, and developing solutions to real-world problems.
              </p>
              <p>
                I continuously improve my technical skills through hands-on projects, rigorous coding practice, and deep exploration of emerging AI and web architectures. Whether training predictive models with Scikit-learn or crafting end-to-end web apps with React and Node.js, I strive for clean architecture and measurable impact.
              </p>
            </div>

            {/* Core Values / Strengths pills */}
            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
                <span>Full-Stack Engineering</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-indigo-bright flex-shrink-0" />
                <span>Predictive ML Pipelines</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Clean Code & Architecture</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>Computer Vision (YOLO)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
                <span>Relational & NoSQL DBs</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                <span>Algorithmic Optimization</span>
              </div>
            </div>
          </div>

          {/* Card 2: Academic Spotlight & 10.00 CGPA (Span 4) */}
          <div className="md:col-span-4 p-6 sm:p-7 rounded-3xl bg-gradient-to-b from-navy-700 to-navy-950 border border-electric-cyan/30 hover:border-electric-cyan/40 transition-all shadow-xl flex flex-col justify-between relative group">
            <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1.5 animate-pulse">
              <Award className="w-3 h-3 text-emerald-400" />
              <span>Perfect 10.00</span>
            </div>

            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>

              <div className="text-[11px] font-mono uppercase text-emerald-400 tracking-wider font-semibold">
                Academic Excellence
              </div>
              <h3 className="text-lg font-bold font-display text-white mt-0.5">
                NIAT Hyderabad
              </h3>
              <p className="text-xs text-slate-400">
                NxtWave Institute of Advanced Technologies
              </p>

              {/* Big CGPA Display */}
              <div className="my-4 p-3.5 rounded-2xl bg-navy-950 border border-emerald-500/30 text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">
                  Cumulative GPA
                </span>
                <span className="text-4xl font-extrabold font-display text-gradient-emerald">
                  {PERSONAL_INFO.cgpa}
                </span>
                <span className="text-[11px] text-emerald-400 font-mono block mt-0.5">
                  / 10.00 Maximum Score
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Pursuing <strong className="text-white">B.Tech in CSE</strong> (2024–2028). Actively mastering systems programming and machine learning.
              </p>
            </div>

            <button
              onClick={() => {
                sounds.playClick();
                if (onSelectTab) onSelectTab('education');
              }}
              className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-electric-cyan hover:text-electric-cyan-bright transition-colors w-full text-left"
            >
              <span>View Coursework Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Location & Roots (Span 4) */}
          <div className="md:col-span-4 p-5 rounded-3xl bg-navy-800 border border-white/10 hover:border-electric-cyan/30 transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-neon-indigo/10 border border-neon-indigo/30 flex items-center justify-center text-neon-indigo-bright">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-white">Location & Base</h4>
                <p className="text-xs font-mono text-slate-400">Vikarabad, Telangana, India</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Based in Vikarabad and studying in <strong className="text-white">Hyderabad</strong>. Open to on-site, hybrid, and remote software engineering opportunities.
            </p>

            <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Timezone: IST (UTC+5:30)</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available
              </span>
            </div>
          </div>

          {/* Card 4: Technical Focus Areas (Span 4) */}
          <div className="md:col-span-4 p-5 rounded-3xl bg-navy-800 border border-white/10 hover:border-electric-cyan/30 transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-white">Current Focus</h4>
                <p className="text-xs font-mono text-slate-400">Deep Work & Exploration</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center justify-between p-2 rounded-xl bg-navy-800/60 border border-white/5">
                <span>Predictive ML & Scikit-learn</span>
                <span className="text-electric-cyan font-mono">Advanced</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-navy-800/60 border border-white/5">
                <span>Scalable React & TypeScript</span>
                <span className="text-neon-indigo-bright font-mono">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-navy-800/60 border border-white/5">
                <span>Computer Vision (YOLOv8)</span>
                <span className="text-emerald-400 font-mono">Exploring</span>
              </div>
            </div>

            <div className="mt-2.5 text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Building practical projects daily</span>
            </div>
          </div>

          {/* Card 5: GitHub & Open Source Mindset (Span 4) */}
          <div className="md:col-span-4 p-5 rounded-3xl bg-navy-800 border border-white/10 hover:border-electric-cyan/30 transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-electric-cyan/10 border border-electric-cyan/30 flex items-center justify-center text-electric-cyan">
                <Code className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-white">GitHub Showcase</h4>
                <p className="text-xs font-mono text-electric-cyan">@dodlasakethreddy</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Committed to version control and writing modular, self-documenting code. Check out public repositories containing ML pipelines and full-stack solutions.
            </p>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-electric-cyan hover:text-electric-cyan-bright transition-colors"
            >
              <span>Explore github.com/dodlasakethreddy</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
