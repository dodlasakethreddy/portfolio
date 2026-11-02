import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  BookOpen, 
  CheckCircle,
  Layers
} from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const EducationTimeline: React.FC = () => {
  return (
    <div className="h-full w-full overflow-y-auto px-4 py-4 sm:px-6 md:py-6 scrollbar-thin">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-2">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Education & <span className="text-gradient-emerald">Milestones</span>
          </h2>
          <p className="mt-1 text-slate-400 max-w-2xl text-xs sm:text-sm">
            Formal Computer Science engineering training combined with self-driven full-stack & AI specialization.
          </p>
        </div>

        {/* Education Highlight Box */}
        <div className="rounded-3xl bg-[#090d18] border border-cyan-500/20 shadow-2xl p-5 sm:p-8 relative overflow-hidden mb-6">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 pb-6 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-emerald-400" />
                  <span>CGPA 10.00 / 10.00</span>
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono text-slate-400 bg-white/5 border border-white/10 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{EDUCATION.duration}</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white mt-1">
                {EDUCATION.degree}
              </h3>

              <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs font-mono text-slate-300 mt-1.5">
                <span className="text-cyan-300 font-semibold">{EDUCATION.institution}</span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  {EDUCATION.location}
                </span>
              </div>
            </div>

            {/* Scorecard Callout */}
            <div className="p-3.5 rounded-2xl bg-[#060912] border border-emerald-500/30 text-center min-w-[130px] flex-shrink-0">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-0.5">
                Current Standing
              </span>
              <span className="text-3xl font-extrabold font-display text-gradient-emerald">
                {EDUCATION.cgpa.split(' ')[0]}
              </span>
              <span className="text-[10px] font-mono text-emerald-400 block mt-0.5">
                Perfect Score
              </span>
            </div>
          </div>

          {/* Academic Highlights & Coursework */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Key Academic Focus */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-3 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Key Focus & Highlights
              </h4>
              <ul className="space-y-2.5">
                {EDUCATION.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Coursework */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold mb-3 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Core Engineering Curriculum
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {EDUCATION.coursework.map((course, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-xl bg-slate-900/90 border border-white/5 text-slate-300 text-xs font-mono hover:border-violet-500/30 transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
