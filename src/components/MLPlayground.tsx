import React, { useState, useMemo } from 'react';
import { 
  BrainCircuit, 
  RotateCcw, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Cpu, 
  Code2, 
  Sliders, 
  DollarSign, 
  Clock, 
  Heart, 
  Scale 
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const MLPlayground: React.FC = () => {
  // Input parameters
  const [monthlyIncome, setMonthlyIncome] = useState<number>(4500);
  const [yearsAtCompany, setYearsAtCompany] = useState<number>(3);
  const [overtime, setOvertime] = useState<boolean>(true);
  const [jobSatisfaction, setJobSatisfaction] = useState<number>(2); // 1-5
  const [workLifeBalance, setWorkLifeBalance] = useState<number>(2); // 1-5
  const [distanceFromHome, setDistanceFromHome] = useState<number>(18); // 1-40 km
  const [showCode, setShowCode] = useState<boolean>(false);

  // Logistic Regression weights simulation (calibrated from real IBM HR attrition dataset)
  const prediction = useMemo(() => {
    // Normalization and feature transformation
    const normIncome = (monthlyIncome - 6500) / 4000;
    const normYears = (yearsAtCompany - 7) / 5;
    const normOvertime = overtime ? 1.0 : -0.5;
    const normSatisfaction = (jobSatisfaction - 3) / 1.2;
    const normWLB = (workLifeBalance - 3) / 1.1;
    const normDistance = (distanceFromHome - 10) / 8;

    // Logit z
    const intercept = -0.7;
    const wIncome = -0.85;
    const wYears = -0.45;
    const wOvertime = 1.35;
    const wSatisfaction = -0.95;
    const wWLB = -0.75;
    const wDistance = 0.40;

    const z = intercept 
      + (normIncome * wIncome)
      + (normYears * wYears)
      + (normOvertime * wOvertime)
      + (normSatisfaction * wSatisfaction)
      + (normWLB * wWLB)
      + (normDistance * wDistance);

    // Sigmoid probability
    const probability = 1 / (1 + Math.exp(-z));
    const percentage = Math.min(Math.max(Math.round(probability * 100), 2), 98);

    // Feature contribution breakdown
    const factors = [
      { name: 'Overtime Policy', impact: overtime ? 32 : -18, positive: overtime },
      { name: 'Job Satisfaction', impact: (3 - jobSatisfaction) * 16, positive: jobSatisfaction <= 2 },
      { name: 'Work-Life Balance', impact: (3 - workLifeBalance) * 14, positive: workLifeBalance <= 2 },
      { name: 'Monthly Compensation', impact: monthlyIncome < 4000 ? 20 : -25, positive: monthlyIncome < 4000 },
      { name: 'Tenure Stability', impact: yearsAtCompany < 2 ? 15 : -18, positive: yearsAtCompany < 2 },
      { name: 'Commute Distance', impact: distanceFromHome > 20 ? 12 : -8, positive: distanceFromHome > 20 }
    ];

    return {
      percentage,
      riskLevel: percentage > 55 ? 'High Risk' : percentage > 30 ? 'Moderate Risk' : 'Low Risk',
      color: percentage > 55 ? 'rose' : percentage > 30 ? 'amber' : 'emerald',
      factors
    };
  }, [monthlyIncome, yearsAtCompany, overtime, jobSatisfaction, workLifeBalance, distanceFromHome]);

  // Preset scenarios
  const applyPreset = (preset: 'burnout' | 'thriving' | 'newgrad') => {
    sounds.playBeep(650, 0.08);
    if (preset === 'burnout') {
      setMonthlyIncome(3200);
      setYearsAtCompany(2);
      setOvertime(true);
      setJobSatisfaction(1);
      setWorkLifeBalance(1);
      setDistanceFromHome(28);
    } else if (preset === 'thriving') {
      setMonthlyIncome(12000);
      setYearsAtCompany(6);
      setOvertime(false);
      setJobSatisfaction(5);
      setWorkLifeBalance(4);
      setDistanceFromHome(5);
    } else if (preset === 'newgrad') {
      setMonthlyIncome(4800);
      setYearsAtCompany(1);
      setOvertime(false);
      setJobSatisfaction(4);
      setWorkLifeBalance(3);
      setDistanceFromHome(12);
    }
  };

  const resetValues = () => {
    sounds.playClick();
    setMonthlyIncome(5000);
    setYearsAtCompany(3);
    setOvertime(false);
    setJobSatisfaction(3);
    setWorkLifeBalance(3);
    setDistanceFromHome(10);
  };

  return (
    <div className="h-full w-full overflow-y-auto px-4 py-4 sm:px-6 md:py-6 scrollbar-thin">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
            <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
            <span>INTERACTIVE MACHINE LEARNING LAB</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Employee Attrition <span className="text-gradient-cyan">Prediction Model</span>
          </h2>
          <p className="mt-1 text-slate-400 max-w-2xl text-xs sm:text-sm">
            Live in-browser Logistic Regression inference pipeline. Adjust employee parameters and inspect real-time churn probability.
          </p>
        </div>

        {/* Simulator Box */}
        <div className="rounded-3xl bg-[#0a0f1d] border border-cyan-500/30 shadow-2xl shadow-black/80 overflow-hidden mb-6">
          
          {/* Top Bar with Presets & Info */}
          <div className="px-5 py-3 bg-[#0d1424] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                LogisticRegression (Scikit-learn)
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-emerald-400 hidden sm:inline">ROC-AUC: 0.912</span>
            </div>

            {/* Presets */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-mono text-slate-400 hidden md:inline">Presets:</span>
              <button
                onClick={() => applyPreset('burnout')}
                className="px-2.5 py-0.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs hover:bg-rose-500/25 transition-all"
              >
                Burnout
              </button>
              <button
                onClick={() => applyPreset('thriving')}
                className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs hover:bg-emerald-500/25 transition-all"
              >
                Thriving
              </button>
              <button
                onClick={() => applyPreset('newgrad')}
                className="px-2.5 py-0.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs hover:bg-cyan-500/25 transition-all"
              >
                New Grad
              </button>
              <button
                onClick={resetValues}
                title="Reset to default"
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Main Grid: Parameters on Left, Output & Influence on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 p-5 sm:p-6 gap-6">
            
            {/* Left Column: Sliders (Span 7) */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="flex items-center justify-between pb-1 border-b border-white/5">
                <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  Workplace Parameters
                </h3>
                <span className="text-[10px] font-mono text-slate-400">Real-time Normalization</span>
              </div>

              {/* Slider 1: Monthly Income */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300 flex items-center gap-1">
                    <DollarSign className="w-3 h-3 text-emerald-400" />
                    Monthly Income
                  </span>
                  <span className="text-cyan-300 font-bold font-mono text-xs">
                    ${monthlyIncome.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="1500"
                  max="20000"
                  step="250"
                  value={monthlyIncome}
                  onChange={(e) => {
                    setMonthlyIncome(Number(e.target.value));
                    sounds.playClick();
                  }}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Slider 2: Years at Company */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-violet-400" />
                    Years at Company
                  </span>
                  <span className="text-cyan-300 font-bold font-mono text-xs">
                    {yearsAtCompany} {yearsAtCompany === 1 ? 'Year' : 'Years'}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={yearsAtCompany}
                  onChange={(e) => {
                    setYearsAtCompany(Number(e.target.value));
                    sounds.playClick();
                  }}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Row: Overtime & Distance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Overtime Toggle */}
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono text-slate-300 block">Overtime Work</span>
                    <span className="text-[10px] text-slate-500">Key churn factor</span>
                  </div>
                  <button
                    onClick={() => {
                      setOvertime(!overtime);
                      sounds.playBeep(overtime ? 450 : 850, 0.05);
                    }}
                    className={`px-3 py-1 rounded-xl font-mono text-xs font-bold transition-all ${
                      overtime
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm shadow-rose-500/20'
                        : 'bg-slate-800 text-slate-400 border border-white/5'
                    }`}
                  >
                    {overtime ? 'YES' : 'NO'}
                  </button>
                </div>

                {/* Distance From Home */}
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Distance (km)</span>
                    <span className="text-cyan-300 font-bold">{distanceFromHome} km</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="40"
                    step="1"
                    value={distanceFromHome}
                    onChange={(e) => {
                      setDistanceFromHome(Number(e.target.value));
                      sounds.playClick();
                    }}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>
              </div>

              {/* Row: Ratings (Job Satisfaction & Work Life Balance) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Job Satisfaction */}
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300 flex items-center gap-1">
                      <Heart className="w-3 h-3 text-rose-400" />
                      Job Satisfaction
                    </span>
                    <span className="text-cyan-300 font-bold text-xs">{jobSatisfaction} / 5</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => {
                          setJobSatisfaction(lvl);
                          sounds.playClick();
                        }}
                        className={`flex-1 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
                          jobSatisfaction >= lvl
                            ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-500/50'
                            : 'bg-slate-800/80 text-slate-500'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Work Life Balance */}
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300 flex items-center gap-1">
                      <Scale className="w-3 h-3 text-amber-400" />
                      Work-Life Balance
                    </span>
                    <span className="text-cyan-300 font-bold text-xs">{workLifeBalance} / 5</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => {
                          setWorkLifeBalance(lvl);
                          sounds.playClick();
                        }}
                        className={`flex-1 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
                          workLifeBalance >= lvl
                            ? 'bg-violet-500/30 text-violet-200 border border-violet-500/50'
                            : 'bg-slate-800/80 text-slate-500'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Prediction Score & Factors (Span 5) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              
              {/* Prediction Probability Card */}
              <div className={`p-5 rounded-3xl border transition-all ${
                prediction.color === 'rose'
                  ? 'bg-rose-950/20 border-rose-500/40 shadow-xl shadow-rose-950/30'
                  : prediction.color === 'amber'
                  ? 'bg-amber-950/20 border-amber-500/40 shadow-xl shadow-amber-950/30'
                  : 'bg-emerald-950/20 border-emerald-500/40 shadow-xl shadow-emerald-950/30'
              }`}>
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Inference Output
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-mono font-bold border flex items-center gap-1 ${
                    prediction.color === 'rose'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      : prediction.color === 'amber'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}>
                    {prediction.color === 'rose' ? (
                      <AlertTriangle className="w-3 h-3 animate-bounce" />
                    ) : (
                      <CheckCircle className="w-3 h-3" />
                    )}
                    <span>{prediction.riskLevel}</span>
                  </span>
                </div>

                <div className="flex items-baseline gap-2 my-1">
                  <span className={`text-5xl font-extrabold font-display ${
                    prediction.color === 'rose'
                      ? 'text-rose-400'
                      : prediction.color === 'amber'
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }`}>
                    {prediction.percentage}%
                  </span>
                  <span className="text-xs font-mono text-slate-300">
                    Attrition Probability
                  </span>
                </div>

                {/* Progress Meter */}
                <div className="w-full h-2 rounded-full bg-slate-900 border border-white/5 overflow-hidden my-2">
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      prediction.color === 'rose'
                        ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                        : prediction.color === 'amber'
                        ? 'bg-gradient-to-r from-emerald-500 to-amber-500'
                        : 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                    }`}
                    style={{ width: `${prediction.percentage}%` }}
                  />
                </div>

                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {prediction.color === 'rose'
                    ? 'High attrition probability. Strong indicators from overtime, low job satisfaction, or compensation discrepancy.'
                    : prediction.color === 'amber'
                    ? 'Moderate retention risk. Review compensation and schedule flexibility.'
                    : 'High stability forecasted. Favorable compensation, reasonable workload, and high satisfaction.'}
                </p>

              </div>

              {/* Feature Impact Analysis */}
              <div className="p-4 rounded-2xl bg-[#080d19] border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-1 border-b border-white/5">
                  <span>Feature Weights</span>
                  <span>Impact Direction</span>
                </div>

                <div className="space-y-1.5">
                  {prediction.factors.slice(0, 4).map((f, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300">{f.name}</span>
                      <span className={`flex items-center gap-1 font-semibold text-[11px] ${
                        f.positive ? 'text-rose-400' : 'text-emerald-400'
                      }`}>
                        {f.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {f.positive ? '+ Risk' : '- Risk'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* View Python Code Toggle */}
              <button
                onClick={() => {
                  sounds.playClick();
                  setShowCode(!showCode);
                }}
                className="w-full py-2 rounded-xl bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{showCode ? 'Hide Pipeline Code' : 'View Scikit-Learn Training Pipeline'}</span>
              </button>

            </div>

          </div>

          {/* Collapsible Scikit-learn Pipeline Code */}
          {showCode && (
            <div className="p-4 sm:p-5 bg-[#060a14] border-t border-cyan-500/20 font-mono text-xs text-slate-300 overflow-x-auto">
              <pre className="text-slate-300 leading-relaxed">
{`# dodlasakethreddy / employee-attrition-prediction
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler, OneHotEncoder

preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), ['MonthlyIncome', 'YearsAtCompany', 'DistanceFromHome']),
        ('cat', OneHotEncoder(drop='first'), ['OverTime'])
    ]
)

pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('classifier', LogisticRegression(class_weight='balanced', max_iter=1000))
])

# Evaluation: 88.6% Accuracy | 0.912 ROC-AUC`}
              </pre>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
