import React from 'react';
import { 
  Calendar,
  CheckCircle2,
  Award
} from 'lucide-react';

export const EducationTimeline: React.FC = () => {
  return (
    <div className="h-full w-full flex items-center justify-center p-3 sm:p-6 overflow-hidden select-none bg-[#070A12]">
      <div className="w-full max-w-5xl my-auto">
        
        {/* Timeline Layout: Left Spine & Nodes + Right Cards */}
        <div className="relative flex items-stretch">
          
          {/* Vertical Glowing Spine with Horizontal Connector Branches */}
          <div className="relative w-12 sm:w-20 flex-shrink-0 flex flex-col justify-between items-center py-8">
            
            {/* Glowing Gradient Vertical Line (Cyan -> Indigo -> Slate/Purple) */}
            <div className="absolute top-12 bottom-12 w-[3px] bg-gradient-to-b from-[#06B6D4] via-[#6366F1] to-[#3B4261] shadow-[0_0_12px_rgba(6,182,212,0.6)] z-0" />

            {/* Node 1 Connector & Dot */}
            <div className="relative z-10 flex items-center w-full justify-center my-auto">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#070A12] border-2 border-[#06B6D4] flex items-center justify-center shadow-[0_0_14px_#06B6D4]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] animate-pulse" />
              </div>
              {/* Horizontal Branch to Card */}
              <div className="absolute right-0 w-4 sm:w-8 h-[2px] bg-[#06B6D4] shadow-[0_0_8px_#06B6D4]" />
            </div>

            {/* Node 2 Connector & Dot */}
            <div className="relative z-10 flex items-center w-full justify-center my-auto">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#070A12] border-2 border-[#6366F1] flex items-center justify-center shadow-[0_0_14px_#6366F1]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#6366F1]" />
              </div>
              {/* Horizontal Branch to Card */}
              <div className="absolute right-0 w-4 sm:w-8 h-[2px] bg-[#6366F1] shadow-[0_0_8px_#6366F1]" />
            </div>

            {/* Node 3 Connector & Dot */}
            <div className="relative z-10 flex items-center w-full justify-center my-auto">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#070A12] border-2 border-[#818CF8] flex items-center justify-center shadow-[0_0_14px_#818CF8]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#818CF8]" />
              </div>
              {/* Horizontal Branch to Card */}
              <div className="absolute right-0 w-4 sm:w-8 h-[2px] bg-[#818CF8] shadow-[0_0_8px_#818CF8]" />
            </div>

          </div>

          {/* Cards Column */}
          <div className="flex-1 flex flex-col justify-between gap-3 sm:gap-4 pl-1 sm:pl-3">
            
            {/* ─── CARD 1: NIAT HYDERABAD (B.Tech CSE) ─── */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[#0C1222]/85 border border-[#06B6D4]/35 shadow-[0_0_25px_rgba(6,182,212,0.12)] backdrop-blur-md relative overflow-hidden transition-all duration-300 hover:border-[#06B6D4]/60">
              
              {/* Institution Title */}
              <h3 className="text-base sm:text-lg font-bold font-display text-white tracking-tight">
                NxtWave Institute of Advanced Technologies (NIAT)
              </h3>
              
              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5 font-medium">
                B.Tech in Computer Science and Engineering
              </p>

              {/* Badges Row */}
              <div className="flex items-center gap-2 flex-wrap my-3">
                
                {/* Status Pill */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#052e16]/80 text-[#34D399] border border-[#059669]/40">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span>Current Standing (Pursuing)</span>
                </span>

                {/* Timeline Pill */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-slate-300 bg-[#161F36] border border-white/10">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>August 2024 – August 2028</span>
                </span>

                {/* Digital Score Badge with Glow */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#06B6D4] text-[#070A12] border border-[#22D3EE] shadow-[0_0_18px_rgba(6,182,212,0.7)] ml-auto">
                  <span>CGPA 9.2 / 10.00</span>
                </span>
              </div>

              {/* Key Bullet Point */}
              <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-200 mt-2">
                <span className="text-[#06B6D4] font-bold text-base leading-none">•</span>
                <span>Specializing in Full-Stack Web Architecture, Machine Learning pipelines, and Data Structures</span>
              </div>

              {/* Tech Tags Row */}
              <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-white/[0.06] text-xs font-mono">
                <span className="text-slate-400 font-semibold mr-1">Tech</span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-[#06B6D4] transition-colors">
                  #Data Structures
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-[#06B6D4] transition-colors">
                  #Full-Stack Web
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-[#06B6D4] transition-colors">
                  #Machine Learning
                </span>
              </div>

            </div>

            {/* ─── CARD 2: SRI CHAITANYA JUNIOR COLLEGE ─── */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[#0C1222]/85 border border-white/10 hover:border-[#6366F1]/50 shadow-[0_0_20px_rgba(99,102,241,0.08)] backdrop-blur-md relative overflow-hidden transition-all duration-300">
              
              {/* Header: Title on Left, Badges on Right */}
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-white tracking-tight">
                    Sri Chaitanya Junior College
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5 font-medium">
                    Intermediate (MPC – Mathematics, Physics, Chemistry)
                  </p>
                </div>

                {/* Right Badges */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-slate-300 bg-[#161F36] border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>June 2022 – April 2024</span>
                  </span>

                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-[#064e3b]/60 text-[#34D399] border border-[#059669]/30">
                    Status: Completed
                  </span>

                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#06B6D4] text-[#070A12] border border-[#22D3EE] shadow-[0_0_16px_rgba(6,182,212,0.6)]">
                    <span>Score: 97%</span>
                  </span>
                </div>
              </div>

              {/* Key Bullet Point */}
              <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-200 mt-3">
                <span className="text-[#6366F1] font-bold text-base leading-none">•</span>
                <span>Mastered advanced Mathematics, Calculus, Mechanics, and Analytical Physics</span>
              </div>

              {/* Tech Tags Row */}
              <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-white/[0.06] text-xs font-mono">
                <span className="text-slate-400 font-semibold mr-1">Tech</span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-[#6366F1] transition-colors">
                  #Mathematics
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-[#6366F1] transition-colors">
                  #Physics
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-[#6366F1] transition-colors">
                  #Analytical Logic
                </span>
              </div>

            </div>

            {/* ─── CARD 3: KESHAVA REDDY SCHOOL ─── */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[#0C1222]/85 border border-white/10 hover:border-slate-500/40 backdrop-blur-md relative overflow-hidden transition-all duration-300">
              
              {/* Header: Title on Left, Badges on Right */}
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-white tracking-tight">
                    Keshava Reddy School
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5 font-medium">
                    Secondary School Education (Class X)
                  </p>
                </div>

                {/* Right Badges */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono text-slate-300 bg-[#161F36] border border-white/10">
                    Completed April 2022
                  </span>

                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-[#064e3b]/60 text-[#34D399] border border-[#059669]/30">
                    Status: Completed
                  </span>

                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#06B6D4] text-[#070A12] border border-[#22D3EE] shadow-[0_0_16px_rgba(6,182,212,0.6)]">
                    <span>GPA 9.5</span>
                  </span>
                </div>
              </div>

              {/* Key Bullet Point */}
              <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-200 mt-3">
                <span className="text-slate-400 font-bold text-base leading-none">•</span>
                <span>Secondary School Certification, Algorithmic Foundations, Mathematics & Science Excellence</span>
              </div>

              {/* Tech Tags Row */}
              <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-white/[0.06] text-xs font-mono">
                <span className="text-slate-400 font-semibold mr-1">Tech</span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-slate-100 transition-colors">
                  #Mathematics
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-slate-100 transition-colors">
                  #General Science
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#161F36] border border-white/10 text-slate-300 hover:text-slate-100 transition-colors">
                  #Computer Fundamentals
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
