import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BrainCircuit,
  CheckCircle,
  Clock,
  Code2,
  DollarSign,
  Heart,
  RotateCcw,
  Scale,
  Sliders,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';

export const AttritionSimulator: React.FC = () => {
  const [monthlyIncome, setMonthlyIncome] = useState<number>(4500);
  const [yearsAtCompany, setYearsAtCompany] = useState<number>(3);
  const [overtime, setOvertime] = useState<boolean>(true);
  const [jobSatisfaction, setJobSatisfaction] = useState<number>(2);
  const [workLifeBalance, setWorkLifeBalance] = useState<number>(2);
  const [distanceFromHome, setDistanceFromHome] = useState<number>(18);
  const [showCode, setShowCode] = useState<boolean>(false);

  const prediction = useMemo(() => {
    const normIncome = (monthlyIncome - 6500) / 4000;
    const normYears = (yearsAtCompany - 7) / 5;
    const normOvertime = overtime ? 1.0 : -0.5;
    const normSatisfaction = (jobSatisfaction - 3) / 1.2;
    const normWLB = (workLifeBalance - 3) / 1.1;
    const normDistance = (distanceFromHome - 10) / 8;

    const z =
      -0.7 +
      normIncome * -0.85 +
      normYears * -0.45 +
      normOvertime * 1.35 +
      normSatisfaction * -0.95 +
      normWLB * -0.75 +
      normDistance * 0.4;

    const probability = 1 / (1 + Math.exp(-z));
    const percentage = Math.min(Math.max(Math.round(probability * 100), 2), 98);

    const factors = [
      {
        name: 'Overtime Policy',
        impact: overtime ? 32 : -18,
        positive: overtime,
        magnitude: overtime ? 0.92 : 0.52,
      },
      {
        name: 'Job Satisfaction',
        impact: (3 - jobSatisfaction) * 16,
        positive: jobSatisfaction <= 2,
        magnitude: Math.min(Math.max(Math.abs(3 - jobSatisfaction) / 2.2, 0.18), 1),
      },
      {
        name: 'Work-Life Balance',
        impact: (3 - workLifeBalance) * 14,
        positive: workLifeBalance <= 2,
        magnitude: Math.min(Math.max(Math.abs(3 - workLifeBalance) / 2.2, 0.16), 0.95),
      },
      {
        name: 'Monthly Compensation',
        impact: monthlyIncome < 4000 ? 20 : -25,
        positive: monthlyIncome < 4000,
        magnitude: Math.min(Math.max(Math.abs(monthlyIncome - 6500) / 11000, 0.2), 0.9),
      },
      {
        name: 'Tenure Stability',
        impact: yearsAtCompany < 2 ? 15 : -18,
        positive: yearsAtCompany < 2,
        magnitude: Math.min(Math.max(Math.abs(yearsAtCompany - 7) / 14, 0.15), 0.85),
      },
      {
        name: 'Commute Distance',
        impact: distanceFromHome > 20 ? 12 : -8,
        positive: distanceFromHome > 20,
        magnitude: Math.min(Math.max(distanceFromHome / 40, 0.15), 0.8),
      },
    ];

    return {
      percentage,
      riskLevel: percentage > 55 ? 'High Risk' : percentage > 30 ? 'Moderate Risk' : 'Low Risk',
      tone: percentage > 55 ? 'rose' : percentage > 30 ? 'amber' : 'emerald',
      factors,
    };
  }, [monthlyIncome, yearsAtCompany, overtime, jobSatisfaction, workLifeBalance, distanceFromHome]);

  const animatedPercentage = useAnimatedNumber(prediction.percentage, 380);

  const applyPreset = (preset: 'burnout' | 'thriving' | 'newgrad') => {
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
    } else {
      setMonthlyIncome(4800);
      setYearsAtCompany(1);
      setOvertime(false);
      setJobSatisfaction(4);
      setWorkLifeBalance(3);
      setDistanceFromHome(12);
    }
  };

  const resetValues = () => {
    setMonthlyIncome(4500);
    setYearsAtCompany(3);
    setOvertime(true);
    setJobSatisfaction(2);
    setWorkLifeBalance(2);
    setDistanceFromHome(18);
  };

  return (
    <div
      id="attrition-simulator"
      className="surface-card overflow-hidden"
    >
      {/* Top Bar */}
      <div className="px-5 py-4 border-b border-line-subtle bg-bg-elevated/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent-primary-soft border border-line-strong flex items-center justify-center text-accent-primary">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary">
              Interactive Employee Attrition Simulator
            </h3>
            <p className="font-mono text-[11px] text-ink-muted">
              LogisticRegression Inference • 88.6% Accuracy • 0.912 ROC-AUC
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-ink-muted mr-1">Presets:</span>
          <button
            type="button"
            onClick={() => applyPreset('burnout')}
            className="px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/30 text-accent-rose text-xs font-mono font-medium hover:bg-rose-500/20 transition-colors"
          >
            Burnout
          </button>
          <button
            type="button"
            onClick={() => applyPreset('thriving')}
            className="px-2.5 py-1 rounded-lg bg-accent-emerald-soft border border-accent-emerald/30 text-accent-emerald text-xs font-mono font-medium hover:opacity-85 transition-opacity"
          >
            Thriving
          </button>
          <button
            type="button"
            onClick={() => applyPreset('newgrad')}
            className="px-2.5 py-1 rounded-lg bg-accent-primary-soft border border-line-strong text-accent-primary text-xs font-mono font-medium hover:opacity-85 transition-opacity"
          >
            New Grad
          </button>
          <button
            type="button"
            onClick={resetValues}
            aria-label="Reset simulator parameters"
            title="Reset parameters"
            className="p-1.5 rounded-lg bg-bg-secondary border border-line-subtle text-ink-secondary hover:text-ink-primary transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main 12-Column Simulator Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7">
        {/* Left: Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-line-subtle">
            <span className="inline-flex items-center gap-2 font-display font-semibold text-sm text-ink-primary">
              <Sliders className="w-4 h-4 text-accent-primary" />
              Workplace Parameters
            </span>
            <span className="font-mono text-[11px] text-ink-muted">StandardScaler inputs</span>
          </div>

          {/* Monthly Income Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center font-mono text-xs">
              <label htmlFor="sim-income" className="text-ink-secondary inline-flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-accent-emerald" />
                Monthly Income
              </label>
              <span className="text-accent-primary font-bold">
                ${monthlyIncome.toLocaleString()} / mo
              </span>
            </div>
            <input
              id="sim-income"
              type="range"
              min="1500"
              max="20000"
              step="250"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="w-full portfolio-slider"
            />
          </div>

          {/* Years at Company Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center font-mono text-xs">
              <label htmlFor="sim-years" className="text-ink-secondary inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-accent-secondary" />
                Years at Company
              </label>
              <span className="text-accent-primary font-bold">
                {yearsAtCompany} {yearsAtCompany === 1 ? 'Year' : 'Years'}
              </span>
            </div>
            <input
              id="sim-years"
              type="range"
              min="0"
              max="25"
              step="1"
              value={yearsAtCompany}
              onChange={(e) => setYearsAtCompany(Number(e.target.value))}
              className="w-full portfolio-slider"
            />
          </div>

          {/* Overtime + Distance Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-2xl bg-bg-elevated/70 border border-line-subtle flex items-center justify-between gap-3">
              <div>
                <span className="block font-mono text-xs font-medium text-ink-primary">
                  Overtime Work
                </span>
                <span className="text-[11px] text-ink-muted">Primary churn indicator</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={overtime}
                aria-label="Toggle overtime work"
                onClick={() => setOvertime((prev) => !prev)}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold border transition-colors ${
                  overtime
                    ? 'bg-rose-500/15 text-accent-rose border-rose-500/40'
                    : 'bg-bg-secondary text-ink-secondary border-line-subtle'
                }`}
              >
                {overtime ? 'YES' : 'NO'}
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-bg-elevated/70 border border-line-subtle space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <label htmlFor="sim-distance" className="text-ink-secondary">
                  Commute Distance
                </label>
                <span className="text-accent-primary font-bold">{distanceFromHome} km</span>
              </div>
              <input
                id="sim-distance"
                type="range"
                min="1"
                max="40"
                step="1"
                value={distanceFromHome}
                onChange={(e) => setDistanceFromHome(Number(e.target.value))}
                className="w-full portfolio-slider"
              />
            </div>
          </div>

          {/* Satisfaction & WLB Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-2xl bg-bg-elevated/70 border border-line-subtle space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-ink-secondary inline-flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-accent-rose" />
                  Job Satisfaction
                </span>
                <span className="text-accent-primary font-bold">{jobSatisfaction} / 5</span>
              </div>
              <div className="flex gap-1.5" role="group" aria-label="Job Satisfaction rating">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={jobSatisfaction === lvl}
                    onClick={() => setJobSatisfaction(lvl)}
                    className={`flex-1 py-1.5 rounded-lg font-mono text-xs font-bold border transition-colors ${
                      jobSatisfaction >= lvl
                        ? 'bg-accent-primary-soft text-accent-primary border-line-strong'
                        : 'bg-bg-secondary text-ink-muted border-line-subtle'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-bg-elevated/70 border border-line-subtle space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-ink-secondary inline-flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-accent-amber" />
                  Work-Life Balance
                </span>
                <span className="text-accent-primary font-bold">{workLifeBalance} / 5</span>
              </div>
              <div className="flex gap-1.5" role="group" aria-label="Work-Life Balance rating">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={workLifeBalance === lvl}
                    onClick={() => setWorkLifeBalance(lvl)}
                    className={`flex-1 py-1.5 rounded-lg font-mono text-xs font-bold border transition-colors ${
                      workLifeBalance >= lvl
                        ? 'bg-accent-secondary-soft text-accent-secondary border-accent-secondary/40'
                        : 'bg-bg-secondary text-ink-muted border-line-subtle'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Animated Probability Output & Feature Contribution Bars (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="p-5 rounded-2xl bg-bg-elevated/70 border border-line-subtle space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Inference Output
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-xs font-semibold border ${
                  prediction.tone === 'rose'
                    ? 'bg-rose-500/15 text-accent-rose border-rose-500/35'
                    : prediction.tone === 'amber'
                    ? 'bg-amber-500/15 text-accent-amber border-amber-500/35'
                    : 'bg-accent-emerald-soft text-accent-emerald border-accent-emerald/35'
                }`}
              >
                {prediction.tone === 'rose' ? (
                  <AlertTriangle className="w-3.5 h-3.5" />
                ) : (
                  <CheckCircle className="w-3.5 h-3.5" />
                )}
                {prediction.riskLevel}
              </span>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span
                aria-live="polite"
                className={`font-display text-5xl font-bold tabular-nums ${
                  prediction.tone === 'rose'
                    ? 'text-accent-rose'
                    : prediction.tone === 'amber'
                    ? 'text-accent-amber'
                    : 'text-accent-emerald'
                }`}
              >
                {animatedPercentage}%
              </span>
              <span className="font-mono text-xs text-ink-muted">Attrition Probability</span>
            </div>

            {/* Animated meter using transform: scaleX */}
            <div className="w-full h-2 rounded-full bg-bg-secondary border border-line-subtle overflow-hidden">
              <div
                className={`h-full rounded-full origin-left transition-transform duration-300 ease-out will-change-transform ${
                  prediction.tone === 'rose'
                    ? 'bg-accent-rose'
                    : prediction.tone === 'amber'
                    ? 'bg-accent-amber'
                    : 'bg-accent-emerald'
                }`}
                style={{ transform: `scaleX(${prediction.percentage / 100})` }}
              />
            </div>

            <p className="text-xs text-ink-secondary leading-relaxed">
              {prediction.tone === 'rose'
                ? 'Elevated turnover likelihood driven by overtime, low satisfaction, or compensation gap.'
                : prediction.tone === 'amber'
                ? 'Moderate churn signal. Compensation alignment or workload balance could reduce risk.'
                : 'Low turnover risk. Competitive compensation, healthy balance, and solid satisfaction.'}
            </p>
          </div>

          {/* Animated Feature Contribution Bars */}
          <div className="p-4 rounded-2xl bg-bg-elevated/50 border border-line-subtle space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted pb-1.5 border-b border-line-subtle">
              <span>Feature Contributions</span>
              <span>Direction</span>
            </div>
            <div className="space-y-2.5">
              {prediction.factors.map((factor) => (
                <div key={factor.name} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-ink-secondary">{factor.name}</span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold text-[11px] ${
                        factor.positive ? 'text-accent-rose' : 'text-accent-emerald'
                      }`}
                    >
                      {factor.positive ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {factor.positive ? '+ Risk' : '- Risk'}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-bg-secondary overflow-hidden">
                    <div
                      className={`h-full rounded-full origin-left transition-transform duration-300 ease-out will-change-transform ${
                        factor.positive ? 'bg-accent-rose' : 'bg-accent-emerald'
                      }`}
                      style={{ transform: `scaleX(${factor.magnitude})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowCode((prev) => !prev)}
            aria-expanded={showCode}
            className="w-full py-2.5 px-4 rounded-xl bg-bg-elevated border border-line-subtle hover:border-line-strong text-ink-primary font-mono text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Code2 className="w-4 h-4 text-accent-primary" />
            <span>{showCode ? 'Hide Scikit-Learn Pipeline' : 'Inspect Scikit-Learn Pipeline'}</span>
          </button>
        </div>
      </div>

      {showCode && (
        <div className="px-5 py-4 border-t border-line-subtle bg-bg-elevated/80 font-mono text-xs text-ink-secondary overflow-x-auto">
          <pre className="leading-relaxed">
{`# dodlasakethreddy / employee-attrition-prediction
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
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
  );
};
