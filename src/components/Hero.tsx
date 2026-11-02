import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Sparkles, 
  BrainCircuit, 
  ArrowRight, 
  Download, 
  MapPin, 
  Clock, 
  ExternalLink,
  Code2, 
  CheckCircle2, 
  Copy, 
  Play,
  Layers,
  Award
} from 'lucide-react';
import { PERSONAL_INFO, STATS } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  // Typewriter effect state
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [activeCodeTab, setActiveCodeTab] = useState<'config' | 'ml' | 'terminal'>('config');
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "Dodla Saketh Reddy OS [Version 2.4.0]",
    "System ready. Type 'help', 'predict', or 'skills' below."
  ]);
  const [copiedCode, setCopiedCode] = useState(false);

  // Typewriter logic
  useEffect(() => {
    const roles = PERSONAL_INFO.roles;
    const currentFullRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentFullRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentFullRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentFullRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  // Live IST Clock (Vikarabad/Hyderabad)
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

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playBeep(700, 0.05);
    const cmd = terminalInput.trim().toLowerCase();
    let response = '';

    switch (cmd) {
      case 'help':
        response = "Available commands: 'about', 'cgpa', 'predict', 'github', 'skills', 'clear'";
        break;
      case 'about':
        response = `Dodla Saketh Reddy - B.Tech CSE @ NIAT (2024-2028). Passioned Full-Stack & ML Dev.`;
        break;
      case 'cgpa':
        response = "Academic CGPA: 10.00 / 10.00 (NxtWave Institute of Advanced Technologies)";
        break;
      case 'predict':
        response = "Loading Scikit-learn Logistic Regression... Jump down to #ml-demo section!";
        break;
      case 'github':
        response = "GitHub: https://github.com/dodlasakethreddy";
        break;
      case 'skills':
        response = "Python, C++, JS, React, Node, Laravel, MySQL, MongoDB, Scikit-learn, OpenCV, YOLO";
        break;
      case 'clear':
        setTerminalOutput([]);
        setTerminalInput('');
        return;
      case '':
        return;
      default:
        response = `Command not recognized: '${cmd}'. Type 'help' for options.`;
    }

    setTerminalOutput((prev) => [...prev, `> ${terminalInput}`, response]);
    setTerminalInput('');
  };

  const copyConfigSnippet = () => {
    sounds.playClick();
    const snippet = `const saketh = {
  name: "Dodla Saketh Reddy",
  college: "NIAT Hyderabad",
  degree: "B.Tech CSE (2024 - 2028)",
  cgpa: 10.00,
  stack: ["React", "Node", "Python", "ML", "SQL"],
  status: "Building the future of intelligent web systems"
};`;
    navigator.clipboard.writeText(snippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Personal Intro */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Top Pill: Location & Live Clock */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Opportunities</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 text-slate-300 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Vikarabad, Telangana</span>
                <span className="text-slate-600">|</span>
                <Clock className="w-3 h-3 text-violet-400 ml-0.5" />
                <span>{localTime || 'IST'}</span>
              </div>
            </div>

            {/* Main Headline */}
            <div>
              <p className="font-mono text-cyan-400 text-sm tracking-widest uppercase font-semibold mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                Hello World, I'm
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-display tracking-tight text-white leading-[1.1]">
                Dodla <span className="text-gradient-cyan">Saketh</span> Reddy
              </h1>

              {/* Typewriter text */}
              <div className="mt-4 flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-display font-medium text-slate-300">
                <span className="text-slate-400">Crafting</span>
                <span className="text-gradient-violet font-semibold min-h-[38px] inline-block">
                  {displayText}
                </span>
                <span className="w-0.5 h-6 bg-cyan-400 animate-pulse" />
              </div>
            </div>

            {/* Brief Narrative */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Computer Science & Engineering student at{' '}
              <strong className="text-white font-semibold">NxtWave Institute of Advanced Technologies (NIAT)</strong>, Hyderabad{' '}
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold">
                <Award className="w-3 h-3 text-emerald-400" /> CGPA 10.00
              </span>. 
              Passionate about building high-performance full-stack web applications and intelligent machine learning models.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                onClick={() => sounds.playClick()}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#ml-demo"
                onClick={() => sounds.playClick()}
                className="px-5 py-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 font-semibold text-sm flex items-center gap-2 hover:bg-cyan-500/10 transition-all"
              >
                <BrainCircuit className="w-4 h-4 text-cyan-400" />
                <span>Live ML Simulator</span>
              </a>

              <button
                onClick={() => {
                  sounds.playModal();
                  onOpenResume();
                }}
                className="px-5 py-3.5 rounded-xl bg-slate-900/90 border border-white/10 hover:border-white/30 text-slate-200 font-medium text-sm flex items-center gap-2 hover:text-white transition-all"
              >
                <Download className="w-4 h-4 text-slate-400" />
                <span>Resume</span>
              </button>
            </div>

            {/* Stats Counter Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
              {STATS.map((stat, idx) => (
                <div 
                  key={idx}
                  className="p-3 rounded-xl bg-slate-900/50 border border-white/5 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="text-xl sm:text-2xl font-bold font-display text-white text-gradient-cyan">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                    {stat.subtext}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: High-Tech Interactive Terminal Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#090d16] border border-cyan-500/20 shadow-2xl shadow-black/80 overflow-hidden">
              
              {/* Window Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0d1322] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">saketh-core-engine</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={copyConfigSnippet}
                    title="Copy snippet"
                    className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex items-center px-2 pt-2 bg-[#0b101c] border-b border-white/5 font-mono text-xs overflow-x-auto">
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveCodeTab('config');
                  }}
                  className={`px-3 py-1.5 rounded-t-lg transition-colors flex items-center gap-1.5 border-t border-l border-r ${
                    activeCodeTab === 'config'
                      ? 'bg-[#090d16] text-cyan-300 border-cyan-500/30'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>saketh.config.ts</span>
                </button>
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveCodeTab('ml');
                  }}
                  className={`px-3 py-1.5 rounded-t-lg transition-colors flex items-center gap-1.5 border-t border-l border-r ${
                    activeCodeTab === 'ml'
                      ? 'bg-[#090d16] text-violet-300 border-violet-500/30'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <BrainCircuit className="w-3.5 h-3.5 text-violet-400" />
                  <span>ml_pipeline.py</span>
                </button>
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveCodeTab('terminal');
                  }}
                  className={`px-3 py-1.5 rounded-t-lg transition-colors flex items-center gap-1.5 border-t border-l border-r ${
                    activeCodeTab === 'terminal'
                      ? 'bg-[#090d16] text-emerald-300 border-emerald-500/30'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>interactive_cli</span>
                </button>
              </div>

              {/* Tab 1: TypeScript Config */}
              {activeCodeTab === 'config' && (
                <div className="p-4 sm:p-5 font-mono text-xs text-slate-300 overflow-x-auto min-h-[320px] leading-relaxed">
                  <div className="flex gap-4">
                    <div className="select-none text-slate-600 text-right pr-2">
                      1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10<br/>11<br/>12<br/>13
                    </div>
                    <div className="flex-1">
                      <p><span className="text-violet-400">export const</span> <span className="text-cyan-300">developerProfile</span> = {'{'}</p>
                      <p className="pl-4">name: <span className="text-emerald-300">"Dodla Saketh Reddy"</span>,</p>
                      <p className="pl-4">role: <span className="text-emerald-300">"Full-Stack Dev & AI/ML Enthusiast"</span>,</p>
                      <p className="pl-4">institution: <span className="text-emerald-300">"NIAT Hyderabad"</span>,</p>
                      <p className="pl-4">degree: <span className="text-emerald-300">"B.Tech CSE (2024 - 2028)"</span>,</p>
                      <p className="pl-4">academicCGPA: <span className="text-amber-300 font-bold">10.00</span>,</p>
                      <p className="pl-4">location: <span className="text-emerald-300">"Vikarabad, Telangana, India"</span>,</p>
                      <p className="pl-4">coreLanguages: [<span className="text-emerald-300">"Python"</span>, <span className="text-emerald-300">"C++"</span>, <span className="text-emerald-300">"JavaScript"</span>, <span className="text-emerald-300">"PHP"</span>],</p>
                      <p className="pl-4">frameworks: [<span className="text-emerald-300">"React"</span>, <span className="text-emerald-300">"Node.js"</span>, <span className="text-emerald-300">"Express"</span>, <span className="text-emerald-300">"Tailwind"</span>],</p>
                      <p className="pl-4">machineLearning: [<span className="text-emerald-300">"Scikit-learn"</span>, <span className="text-emerald-300">"OpenCV"</span>, <span className="text-emerald-300">"YOLO"</span>],</p>
                      <p className="pl-4">passion: <span className="text-cyan-300">"Building practical real-world solutions"</span></p>
                      <p>{'};'}</p>
                      <p className="mt-2 text-slate-500">// Ready to create extraordinary software</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Python ML Snippet */}
              {activeCodeTab === 'ml' && (
                <div className="p-4 sm:p-5 font-mono text-xs text-slate-300 overflow-x-auto min-h-[320px] leading-relaxed">
                  <div className="flex gap-4">
                    <div className="select-none text-slate-600 text-right pr-2">
                      1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10<br/>11<br/>12<br/>13
                    </div>
                    <div className="flex-1">
                      <p><span className="text-violet-400">from</span> sklearn.linear_model <span className="text-violet-400">import</span> LogisticRegression</p>
                      <p><span className="text-violet-400">from</span> sklearn.preprocessing <span className="text-violet-400">import</span> StandardScaler</p>
                      <p><span className="text-violet-400">from</span> sklearn.metrics <span className="text-violet-400">import</span> roc_auc_score, accuracy_score</p>
                      <p className="mt-2"><span className="text-slate-500"># Train Employee Attrition Model</span></p>
                      <p>scaler = StandardScaler()</p>
                      <p>X_scaled = scaler.fit_transform(hr_features)</p>
                      <p>clf = LogisticRegression(class_weight=<span className="text-emerald-300">'balanced'</span>)</p>
                      <p>clf.fit(X_train, y_train)</p>
                      <p className="mt-2 text-cyan-300"># Model Evaluation Metrics</p>
                      <p>acc = accuracy_score(y_test, y_pred) <span className="text-slate-500"># 88.6%</span></p>
                      <p>auc = roc_auc_score(y_test, y_probs) <span className="text-slate-500"># 0.912</span></p>
                      <p className="text-emerald-400 font-semibold mt-2">print(f"Model deployed with 88.6% accuracy!")</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Interactive CLI */}
              {activeCodeTab === 'terminal' && (
                <div className="p-4 sm:p-5 font-mono text-xs min-h-[320px] flex flex-col justify-between">
                  <div className="space-y-1 overflow-y-auto max-h-[220px]">
                    {terminalOutput.map((line, idx) => (
                      <p
                        key={idx}
                        className={
                          line.startsWith('>')
                            ? 'text-cyan-400 font-semibold'
                            : line.includes('CGPA')
                            ? 'text-emerald-300 font-bold'
                            : 'text-slate-300'
                        }
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  <form onSubmit={handleTerminalSubmit} className="mt-3 flex items-center gap-2 pt-2 border-t border-white/10">
                    <span className="text-emerald-400 font-bold">$</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="Type 'help', 'predict', 'cgpa'..."
                      className="flex-1 bg-transparent text-white text-xs font-mono focus:outline-none placeholder:text-slate-600"
                    />
                    <button
                      type="submit"
                      className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 text-[11px] hover:bg-cyan-500/30 transition-colors flex items-center gap-1"
                    >
                      <Play className="w-3 h-3" />
                      Run
                    </button>
                  </form>
                </div>
              )}

              {/* Bottom footer status */}
              <div className="px-4 py-2.5 bg-[#070b14] border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>TypeScript 5.7 • Node 22 • Python 3.11</span>
                </span>
                <span className="text-cyan-400">UTF-8</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
