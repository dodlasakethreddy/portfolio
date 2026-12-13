import React, { useEffect, useState } from 'react';
import { Award, Check, Copy, Mail, MapPin, Printer, X } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO, PROJECTS, SKILLS } from '../data';
import { GithubIcon } from './Icons';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const groupedSkills = {
    'Programming Languages': SKILLS.filter((s) => s.category === 'languages').map((s) => s.name),
    'Frontend Development': SKILLS.filter((s) => s.category === 'frontend').map((s) => s.name),
    'Backend & APIs': SKILLS.filter((s) => s.category === 'backend').map((s) => s.name),
    Databases: SKILLS.filter((s) => s.category === 'databases').map((s) => s.name),
    'AI & Machine Learning': SKILLS.filter((s) => s.category === 'aiml').map((s) => s.name),
    'Developer Tools': SKILLS.filter((s) => s.category === 'tools').map((s) => s.name),
  };

  const copyMarkdownResume = () => {
    const skillLines = Object.entries(groupedSkills)
      .map(([cat, items]) => `- **${cat}:** ${items.join(', ')}`)
      .join('\n');

    const projectLines = PROJECTS.slice(0, 3)
      .map((p, idx) => `### ${idx + 1}. ${p.title}\n- ${p.description}\n- Stack: ${p.techStack.join(', ')}`)
      .join('\n\n');

    const md = `# ${PERSONAL_INFO.name}
**${PERSONAL_INFO.title}**
- Location: ${PERSONAL_INFO.location}
- Email: ${PERSONAL_INFO.email}
- GitHub: ${PERSONAL_INFO.github}

## EDUCATION
**${EDUCATION.institution}**, ${EDUCATION.location}
*${EDUCATION.degree}* | ${EDUCATION.duration}
- **CGPA: ${EDUCATION.cgpa}**
- Coursework: ${EDUCATION.coursework.join(', ')}

## TECHNICAL SKILLS
${skillLines}

## FEATURED PROJECTS
${projectLines}
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-3xl bg-bg-secondary border border-line-strong shadow-card-hover overflow-hidden my-auto animate-modal-in"
      >
        {/* Top Action Bar */}
        <div className="px-6 py-4 bg-bg-elevated/70 border-b border-line-subtle flex flex-wrap items-center justify-between gap-3">
          <span id="resume-modal-title" className="font-mono text-xs uppercase tracking-wider text-accent-emerald font-semibold">
            Curriculum Vitae — {PERSONAL_INFO.name}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyMarkdownResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-secondary border border-line-subtle text-xs font-mono text-ink-secondary hover:text-ink-primary transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-accent-emerald" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied MD' : 'Copy Text'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-primary text-white dark:text-slate-950 text-xs font-mono font-semibold hover:opacity-90 transition-opacity"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-lg bg-bg-secondary border border-line-subtle text-ink-secondary hover:text-ink-primary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div id="printable-resume" className="p-6 sm:p-10 max-h-[82vh] overflow-y-auto space-y-8">
          <div className="border-b border-line-subtle pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-bold text-ink-primary">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="font-mono text-sm text-accent-primary mt-1">
                  {PERSONAL_INFO.title}
                </p>
              </div>
              <div className="font-mono text-xs text-ink-secondary space-y-1 sm:text-right">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent-primary" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-accent-secondary" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <GithubIcon className="w-3.5 h-3.5 text-accent-emerald" />
                  <span>github.com/dodlasakethreddy</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-ink-secondary leading-relaxed">
              {PERSONAL_INFO.bio.replace(/\n+/g, ' ')}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent-primary font-bold mb-3">
              Education
            </h2>
            <div className="p-4 rounded-2xl bg-bg-elevated/60 border border-line-subtle space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-display font-bold text-ink-primary text-base">
                  {EDUCATION.institution}
                </h3>
                <span className="font-mono text-xs text-ink-muted">{EDUCATION.duration}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <span className="text-accent-primary font-medium">{EDUCATION.degree}</span>
                <span className="font-mono font-bold text-accent-emerald inline-flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  CGPA: {EDUCATION.cgpa}
                </span>
              </div>
              <p className="text-xs text-ink-secondary pt-2 border-t border-line-subtle">
                <strong className="text-ink-primary">Coursework:</strong> {EDUCATION.coursework.join(', ')}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent-primary font-bold mb-3">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.entries(groupedSkills).map(([category, items]) => (
                <div
                  key={category}
                  className="p-3 rounded-xl bg-bg-elevated/50 border border-line-subtle"
                >
                  <strong className="block font-mono text-[11px] text-ink-primary mb-1">
                    {category}
                  </strong>
                  <span className="text-ink-secondary">{items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent-primary font-bold mb-3">
              Featured Projects
            </h2>
            <div className="space-y-3">
              {PROJECTS.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-2xl bg-bg-elevated/50 border border-line-subtle"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-display font-bold text-sm text-ink-primary">
                      {proj.title}
                    </h3>
                    <span className="font-mono text-[11px] text-accent-primary">
                      {proj.githubUrl}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
