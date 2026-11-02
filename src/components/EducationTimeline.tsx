import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  CheckCircle,
  Clock,
  Layers
} from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';

export const EducationTimeline: React.FC = () => {
  return (
    <section id="education" className="py-24 relative bg-[#04060c]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
            Education & <span className="text-gradient-emerald">Milestones</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            Formal Computer Science engineering training combined with self-driven full-stack & AI specialization.
          </p>
        </div>

        {/* Education Highlight Box */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#090d18] border border-cyan-500/20 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-white/10">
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

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white mt-2">
                {EDUCATION.degree}
              </h3>

              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono text-slate-300 mt-2">
                <span className="text-cyan-300 font-semibold">{EDUCATION.institution}</span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  {EDUCATION.location}
                </span>
              </div>
            </div>

            {/* Scorecard Callout */}
            <div className="p-4 rounded-2xl bg-[#060912] border border-emerald-500/30 text-center min-w-[140px] flex-shrink-0">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-0.5">
                Current Standing
              </span>
              <span className="text-4xl font-extrabold font-display text-gradient-emerald">
                {EDUCATION.cgpa.split(' ')[0]}
              </span>
              <span className="text-[11px] font-mono text-emerald-400 block mt-0.5">
                Perfect Score
              </span>
            </div>
          </div>

          {/* Academic Highlights & Coursework */}
          <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Key Academic Focus */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Key Focus & Highlights
              </h4>
              <ul className="space-y-3">
                {EDUCATION.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Coursework */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Core Engineering Curriculum
              </h4>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/5 text-slate-300 text-xs font-mono hover:border-violet-500/30 transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
