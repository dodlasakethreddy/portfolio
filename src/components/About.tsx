import React from 'react';
import { 
  GraduationCap, 
  Award, 
  MapPin, 
  Sparkles, 
  Target, 
  Brain, 
  Code, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight,
  TrendingUp,
  Flame
} from 'lucide-react';
import { PERSONAL_INFO, EDUCATION } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
            About <span className="text-gradient-cyan">Dodla Saketh Reddy</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            Bridging algorithmic intelligence, modern full-stack development, and real-world problem solving.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Main Story & Philosophy (Span 8) */}
          <div className="md:col-span-8 p-6 sm:p-8 rounded-3xl bg-[#090d18] border border-white/10 hover:border-cyan-500/30 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white">Engineering Philosophy</h3>
                <p className="text-xs font-mono text-cyan-400">Passionate Builder & Lifelong Learner</p>
              </div>
            </div>

            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
              <p>
                I am a <strong className="text-white">Computer Science and Engineering</strong> student passionate about software development, full-stack web development, machine learning, and artificial intelligence.
              </p>
              <p>
                I enjoy building <strong className="text-cyan-300">practical applications</strong>, solving programming problems, exploring new technologies, and developing solutions to real-world problems.
              </p>
              <p>
                I continuously improve my technical skills through hands-on projects, rigorous coding practice, and deep exploration of emerging AI and web architectures. Whether training predictive models with Scikit-learn or crafting end-to-end web apps with React and Node.js, I strive for clean architecture and measurable impact.
              </p>
            </div>

            {/* Core Values / Strengths pills */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Full-Stack Engineering</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-violet-400 flex-shrink-0" />
                <span>Predictive ML Pipelines</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Clean Code & Architecture</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Computer Vision (YOLO)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Relational & NoSQL DBs</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>Algorithmic Optimization</span>
              </div>
            </div>
          </div>

          {/* Card 2: Academic Spotlight & 10.00 CGPA (Span 4) */}
          <div className="md:col-span-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#0e1628] to-[#080d19] border border-cyan-500/30 hover:border-cyan-400 transition-all shadow-xl flex flex-col justify-between relative group">
            <div className="absolute top-2 right-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-mono font-bold flex items-center gap-1.5 animate-pulse">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Perfect 10.00</span>
            </div>

            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <GraduationCap className="w-6 h-6" />
              </div>

              <div className="text-xs font-mono uppercase text-emerald-400 tracking-wider font-semibold">
                Academic Excellence
              </div>
              <h3 className="text-xl font-bold font-display text-white mt-1">
                NIAT Hyderabad
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                NxtWave Institute of Advanced Technologies
              </p>

              {/* Big CGPA Display */}
              <div className="my-6 p-4 rounded-2xl bg-[#060912] border border-emerald-500/30 text-center">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
                  Cumulative Grade Point Average
                </span>
                <span className="text-5xl font-extrabold font-display text-gradient-emerald">
                  {PERSONAL_INFO.cgpa}
                </span>
                <span className="text-xs text-emerald-400 font-mono block mt-1">
                  / 10.00 Maximum Score
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Pursuing <strong className="text-white">B.Tech in Computer Science and Engineering</strong> (2024–2028). Actively mastering algorithms, systems programming, and modern machine learning.
              </p>
            </div>

            <a
              href="#education"
              onClick={() => sounds.playClick()}
              className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              <span>View Coursework Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 3: Location & Roots (Span 4) */}
          <div className="md:col-span-4 p-6 rounded-3xl bg-[#090d18] border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-white">Location & Base</h4>
                <p className="text-xs font-mono text-slate-400">Vikarabad, Telangana, India</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Living in Vikarabad and studying in the tech hub of <strong className="text-white">Hyderabad</strong>. Open to on-site, hybrid, and global remote software engineering opportunities.
            </p>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Timezone: IST (UTC+5:30)</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available
              </span>
            </div>
          </div>

          {/* Card 4: Technical Focus Areas (Span 4) */}
          <div className="md:col-span-4 p-6 rounded-3xl bg-[#090d18] border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-white">Current Focus</h4>
                <p className="text-xs font-mono text-slate-400">Deep Work & Exploration</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-white/5">
                <span>Predictive ML & Scikit-learn</span>
                <span className="text-cyan-400 font-mono">Advanced</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-white/5">
                <span>Scalable React & TypeScript</span>
                <span className="text-violet-400 font-mono">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-white/5">
                <span>Computer Vision (YOLOv8)</span>
                <span className="text-emerald-400 font-mono">Exploring</span>
              </div>
            </div>

            <div className="mt-3 text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Building practical projects daily</span>
            </div>
          </div>

          {/* Card 5: GitHub & Open Source Mindset (Span 4) */}
          <div className="md:col-span-4 p-6 rounded-3xl bg-[#090d18] border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-white">GitHub Showcase</h4>
                <p className="text-xs font-mono text-cyan-400">@dodlasakethreddy</p>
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
              className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              <span>Explore github.com/dodlasakethreddy</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
