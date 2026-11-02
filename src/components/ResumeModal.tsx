import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  Mail, 
  MapPin, 
  Award
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { PERSONAL_INFO, EDUCATION, SKILLS, PROJECTS } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  const copyMarkdownResume = () => {
    sounds.playClick();
    const md = `# ${PERSONAL_INFO.name}
**${PERSONAL_INFO.title}**
- Location: ${PERSONAL_INFO.location}
- Email: ${PERSONAL_INFO.email}
- GitHub: ${PERSONAL_INFO.github}

---

## EDUCATION
**${EDUCATION.institution}**, Hyderabad
*${EDUCATION.degree}* | ${EDUCATION.duration}
- **CGPA: ${EDUCATION.cgpa}**
- Coursework: ${EDUCATION.coursework.join(', ')}

---

## TECHNICAL SKILLS
- **Programming Languages:** Python, C++, JavaScript, PHP, SQL
- **Frontend Development:** HTML5, CSS3, React.js, TypeScript, Tailwind CSS, Bootstrap
- **Backend Development:** Node.js, Express.js, Laravel, PHP, REST APIs
- **Databases:** MySQL, MongoDB, MongoDB Atlas
- **AI & Machine Learning:** Scikit-learn, OpenCV, YOLO, Logistic Regression, Linear Regression, KNN, SVM, Decision Trees, Random Forest, NumPy, Pandas, NLP, Preprocessing
- **Tools:** Git, GitHub, VS Code, Postman, Figma, Vite, XAMPP

---

## FEATURED PROJECTS
### 1. Employee Attrition Prediction & Analytics
- Machine learning model utilizing Logistic Regression, Scikit-learn, Pandas, and NumPy to predict workplace turnover.
- Achieved 88.6% accuracy and 0.912 ROC-AUC with standardized preprocessing pipelines.

### 2. OmniPulse - Full-Stack SaaS Hub
- Full-stack web application with React, TypeScript, Node.js, Express, and MongoDB Atlas.
- Custom JWT auth flow, responsive dashboards, and micro-modular REST APIs.

### 3. VisionGuard - Real-Time YOLO & OpenCV Detection
- Deep learning computer vision pipeline with Python, OpenCV, and YOLOv8 for 80+ class object detection at 35+ FPS.
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl rounded-3xl bg-[#090d18] border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-[#0d1424] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="text-xs font-mono uppercase text-emerald-400 font-semibold tracking-wider">
              Resume / Curriculum Vitae
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyMarkdownResume}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied MD!' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-xs font-mono text-cyan-300 hover:bg-cyan-500/30 flex items-center gap-1.5 transition-colors border border-cyan-500/30"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Container */}
        <div id="printable-resume" className="p-6 sm:p-10 max-h-[80vh] overflow-y-auto space-y-8 bg-[#090d18] text-slate-100">
          
          {/* Resume Header */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm font-mono text-cyan-400 font-medium mt-1">
                  {PERSONAL_INFO.title}
                </p>
              </div>

              <div className="text-xs font-mono text-slate-300 space-y-1 sm:text-right">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-violet-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <GithubIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>github.com/dodlasakethreddy</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {PERSONAL_INFO.bio.replace(/\n+/g, ' ')}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Education
            </h2>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h3 className="font-bold text-white text-base">
                  {EDUCATION.institution}
                </h3>
                <span className="text-xs font-mono text-slate-400">{EDUCATION.duration}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-300">
                <span className="text-cyan-300 font-medium">{EDUCATION.degree}</span>
                <span className="font-bold font-mono text-emerald-400 flex items-center gap-1 mt-1 sm:mt-0">
                  <Award className="w-3.5 h-3.5" />
                  CGPA: {EDUCATION.cgpa}
                </span>
              </div>
              <p className="text-xs text-slate-400 pt-2 border-t border-white/5">
                <strong className="text-slate-300">Coursework:</strong> {EDUCATION.coursework.join(', ')}
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Technical Skills
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5">
                <strong className="text-white block font-mono text-[11px] mb-1">Programming Languages</strong>
                <span className="text-slate-300">Python, C++, JavaScript, PHP, SQL</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5">
                <strong className="text-white block font-mono text-[11px] mb-1">Frontend Development</strong>
                <span className="text-slate-300">React.js, TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5">
                <strong className="text-white block font-mono text-[11px] mb-1">Backend & APIs</strong>
                <span className="text-slate-300">Node.js, Express.js, Laravel, PHP, REST APIs</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5">
                <strong className="text-white block font-mono text-[11px] mb-1">Databases</strong>
                <span className="text-slate-300">MySQL, MongoDB, MongoDB Atlas</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 sm:col-span-2">
                <strong className="text-white block font-mono text-[11px] mb-1">AI & Machine Learning</strong>
                <span className="text-slate-300">
                  Scikit-learn, OpenCV, YOLO, Logistic Regression, Linear Regression, KNN, SVM, Decision Trees, Random Forest, NumPy, Pandas, NLP, Preprocessing & Evaluation
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 sm:col-span-2">
                <strong className="text-white block font-mono text-[11px] mb-1">Developer Tools</strong>
                <span className="text-slate-300">Git, GitHub, VS Code, Postman, Figma, Vite, XAMPP</span>
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Key Engineering Projects
            </h2>

            <div className="space-y-4">
              {PROJECTS.slice(0, 3).map((proj) => (
                <div key={proj.id} className="p-4 rounded-2xl bg-slate-900/40 border border-white/5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h3 className="font-bold text-white text-sm">
                      {proj.title}
                    </h3>
                    <span className="text-xs font-mono text-cyan-400">{proj.githubUrl}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {proj.techStack.map((tech, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
