import React, { useState, useMemo } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Gauge,
  GitCompare,
  Layers,
  Mail,
  RefreshCw,
  ShieldAlert,
  Sliders,
  Sparkles,
  Terminal,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';

export interface CumulativeEffortCalculatorProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

interface CalculatorInputs {
  ces: number;
  totalIncidents: number;
  reopenedTickets: number;
  tierTransfers: number;
  ttrActual: number;
  ttrTarget: number;
  slaAttainment: number;
}

interface PresetScenario {
  id: string;
  label: string;
  badge: string;
  values: CalculatorInputs;
}

const PRESETS: PresetScenario[] = [
  {
    id: 'watermelon',
    label: 'Watermelon Trap',
    badge: 'Q4 // DEFAULT',
    values: {
      ces: 2.8,
      totalIncidents: 1000,
      reopenedTickets: 220,
      tierTransfers: 310,
      ttrActual: 3.8,
      ttrTarget: 4.0,
      slaAttainment: 96.0,
    },
  },
  {
    id: 'frictionless',
    label: 'Frictionless Operation',
    badge: 'Q1 // OPTIMAL',
    values: {
      ces: 6.2,
      totalIncidents: 1000,
      reopenedTickets: 15,
      tierTransfers: 20,
      ttrActual: 3.0,
      ttrTarget: 4.0,
      slaAttainment: 98.0,
    },
  },
  {
    id: 'breakdown',
    label: 'Operational Breakdown',
    badge: 'Q3 // CRITICAL',
    values: {
      ces: 2.2,
      totalIncidents: 1000,
      reopenedTickets: 420,
      tierTransfers: 480,
      ttrActual: 7.5,
      ttrTarget: 4.0,
      slaAttainment: 68.0,
    },
  },
  {
    id: 'inefficiency',
    label: 'High-Touch Inefficiency',
    badge: 'Q2 // SLOW',
    values: {
      ces: 5.8,
      totalIncidents: 800,
      reopenedTickets: 40,
      tierTransfers: 50,
      ttrActual: 6.2,
      ttrTarget: 4.0,
      slaAttainment: 78.0,
    },
  },
];

interface SliderControlProps {
  label: string;
  symbol?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  accentColor?: 'red' | 'green';
  helperText?: string;
  statusTag?: { text: string; tone: 'red' | 'green' };
  onChange: (val: number) => void;
}

const SliderControl: React.FC<SliderControlProps> = ({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit = '',
  accentColor = 'red',
  helperText,
  statusTag,
  onChange,
}) => {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const fillHex = accentColor === 'green' ? '#10B981' : '#FF4D4D';

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseFloat(e.target.value);
    if (!Number.isNaN(raw)) {
      const clamped = Math.min(max, Math.max(min, raw));
      onChange(clamped);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-white tracking-tight">
            {label}
          </label>
          {symbol && (
            <span className="font-mono text-[11px] text-[#64748B] bg-[#1E293B] px-1.5 py-0.5 rounded border border-[#334155]">
              {symbol}
            </span>
          )}
          {statusTag && (
            <span
              className={`font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                statusTag.tone === 'green'
                  ? 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'
                  : 'text-[#FF4D4D] bg-[#FF4D4D]/10 border-[#FF4D4D]/30'
              }`}
            >
              {statusTag.text}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleNumberChange}
            className="w-24 bg-[#0F172A] border border-[#334155] focus:border-[#FF4D4D] focus:outline-none rounded-md px-2.5 py-1 text-right font-mono text-xs font-bold text-white transition-colors"
          />
          {unit && (
            <span className="font-mono text-xs text-[#64748B] w-5">{unit}</span>
          )}
        </div>
      </div>

      <div className="relative flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          style={{
            background: `linear-gradient(to right, ${fillHex} 0%, ${fillHex} ${pct}%, #1E293B ${pct}%, #1E293B 100%)`,
          }}
          className="w-full h-2 rounded-md appearance-none cursor-pointer accent-[#FF4D4D] focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B]">
        <span>
          MIN: {min}
          {unit}
        </span>
        {helperText && (
          <span className="text-[#64748B] text-right font-sans text-xs">
            {helperText}
          </span>
        )}
        <span>
          MAX: {max}
          {unit}
        </span>
      </div>
    </div>
  );
};

export const CumulativeEffortCalculator: React.FC<CumulativeEffortCalculatorProps> = ({
  onBack,
  onNavigate,
}) => {
  const [activePreset, setActivePreset] = useState<string>('watermelon');
  const [ces, setCes] = useState<number>(2.8);
  const [totalIncidents, setTotalIncidents] = useState<number>(1000);
  const [reopenedTickets, setReopenedTickets] = useState<number>(220);
  const [tierTransfers, setTierTransfers] = useState<number>(310);
  const [ttrActual, setTtrActual] = useState<number>(3.8);
  const [ttrTarget, setTtrTarget] = useState<number>(4.0);

  const loadPreset = (preset: PresetScenario) => {
    setActivePreset(preset.id);
    setCes(preset.values.ces);
    setTotalIncidents(preset.values.totalIncidents);
    setReopenedTickets(preset.values.reopenedTickets);
    setTierTransfers(preset.values.tierTransfers);
    setTtrActual(preset.values.ttrActual);
    setTtrTarget(preset.values.ttrTarget);
  };

  const updateField = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    value: number
  ) => {
    setActivePreset('custom');
    setter(value);
  };

  const metrics = useMemo(() => {
    const safeIncidents = Math.max(1, totalIncidents);
    const safeTarget = Math.max(0.1, ttrTarget);

    // 1. Friction Multiplier
    const frictionRatio = (reopenedTickets + tierTransfers) / safeIncidents;
    const frictionMultiplier = 1 + frictionRatio;
    const frictionIncreasePct = frictionRatio * 100;

    // 2. TTR Efficiency Ratio & Calculated SLA Attainment (Actual / Target)
    const efficiencyRatio = ttrActual / safeTarget;
    const slaAttainment = efficiencyRatio * 100;

    // 3. Cumulative Effort Index (CEI)
    const cei = ces * frictionMultiplier * efficiencyRatio;

    // 4. Normalized Experience Score (Min-Max scaling of CES across 1 to 7 scale)
    const normalizedCesPct = ((ces - 1) / (7 - 1)) * 100;

    // 5. Experience Gap (Watermelon Spread)
    const experienceGap = slaAttainment - normalizedCesPct;

    // CEI vs CES change percentage
    const ceiDeltaPct = ces > 0 ? ((cei - ces) / ces) * 100 : 0;

    // Dynamic Diagnostic Interpretation
    let diagnosticTitle = 'Zero Operational Friction';
    let diagnosticDescription =
      'Frictionless handoffs, zero reopens, exact SLA match.';
    let diagnosticTone: 'red' | 'green' = 'green';

    if (cei - ces > 0.005) {
      diagnosticTitle = 'Process Drag Inflation';
      diagnosticDescription =
        'Operational bottlenecks, reopens, and ticket bouncing multiply perceived friction beyond the baseline score.';
      diagnosticTone = 'red';
    } else if (ces - cei > 0.005) {
      diagnosticTitle = 'Velocity Mitigation';
      diagnosticDescription =
        'High operational speed is mitigating an otherwise difficult user experience.';
      diagnosticTone = 'green';
    }

    // Quadrant Classification
    let quadrantId: 'Q1' | 'Q2' | 'Q3' | 'Q4' = 'Q4';
    let quadrantTitle = 'Quadrant IV: Watermelon Gaming Trap';
    let quadrantSubtitle = 'High compliance hides reopens and user friction.';
    let recommendation =
      'Audit premature closures and freeze raw velocity bonuses. Implement Stage 1 friction audits across all tier handoffs.';

    if (slaAttainment >= 90 && ces < 5.0) {
      quadrantId = 'Q4';
      quadrantTitle = 'Quadrant IV: Watermelon Gaming Trap';
      quadrantSubtitle = 'High compliance hides reopens and user friction.';
      recommendation =
        'Audit premature closures and freeze raw velocity bonuses. Implement Stage 1 friction audits across all tier handoffs.';
    } else if (slaAttainment >= 90 && ces >= 5.0) {
      quadrantId = 'Q1';
      quadrantTitle = 'Quadrant I: High-Touch Efficiency';
      quadrantSubtitle = 'Balanced speed and low friction.';
      recommendation =
        'Codify current L1/L2 resolution workflows as the baseline XLA standard and transition monthly reporting to executive outcome scorecards.';
    } else if (slaAttainment < 90 && ces < 5.0) {
      quadrantId = 'Q3';
      quadrantTitle = 'Quadrant III: Operational Breakdown';
      quadrantSubtitle = 'Tickets miss targets and users struggle.';
      recommendation =
        'Triage multi-tier escalation bottlenecks immediately. Eliminate ping-pong routing between support queues before enforcing velocity targets.';
    } else {
      quadrantId = 'Q2';
      quadrantTitle = 'Quadrant II: High-Touch Inefficiency';
      quadrantSubtitle = 'Users satisfied but waiting too long.';
      recommendation =
        'Preserve high-empathy technician quality while automating repetitive fulfillment requests to bring actual TTR within target bounds.';
    }

    return {
      frictionRatio,
      frictionMultiplier,
      frictionIncreasePct,
      efficiencyRatio,
      slaAttainment,
      cei,
      normalizedCesPct,
      experienceGap,
      ceiDeltaPct,
      diagnosticTitle,
      diagnosticDescription,
      diagnosticTone,
      quadrantId,
      quadrantTitle,
      quadrantSubtitle,
      recommendation,
    };
  }, [
    ces,
    totalIncidents,
    reopenedTickets,
    tierTransfers,
    ttrActual,
    ttrTarget,
  ]);

  const isWatermelonTrap =
    metrics.quadrantId === 'Q4' || metrics.experienceGap >= 25;

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans selection:bg-[#FF4D4D] selection:text-white">
      {/* Top Window Chrome & Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur-md border-b border-[#334155]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            {/* macOS-style subtle window dots */}
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D4D]/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#64748B]/50 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/70 inline-block" />
            </div>

            <div className="h-4 w-[1px] bg-[#334155] hidden sm:block" />

            <div className="flex items-center gap-2 font-mono text-xs text-[#64748B] truncate">
              <Terminal className="w-3.5 h-3.5 text-[#FF4D4D] shrink-0" />
              <span className="truncate">
                itoutcomes.ca <span className="text-[#334155]">//</span>{' '}
                XLA_Governance <span className="text-[#334155]">//</span>{' '}
                <span className="text-white font-semibold">
                  Cumulative_Effort_Index
                </span>
              </span>
            </div>
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 bg-[#1E293B] hover:bg-[#334155] text-white border border-[#334155] rounded-md font-mono text-xs font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#FF4D4D]" />
              <span>Back to Main Page</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {/* A. Header Section */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#0F172A] border border-[#334155] rounded-md mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF4D4D] animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              XLA DIAGNOSTIC TOOLKIT
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-3">
                Cumulative Effort Index (CEI) Calculator
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] max-w-3xl">
                Expose metric gaming and quantify the operational drag hidden
                beneath standard SLA compliance.
              </p>
            </div>

            {/* Scenario Preset Bar */}
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                LOAD BENCHMARK TELEMETRY PRESET:
              </span>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset) => {
                  const isActive = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => loadPreset(preset)}
                      className={`px-3 py-2 rounded-md font-mono text-xs font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                        isActive
                          ? 'bg-[#FF4D4D] text-white border-[#FF4D4D] shadow-lg shadow-[#FF4D4D]/20'
                          : 'bg-[#0F172A] text-white/80 border-[#334155] hover:border-[#64748B] hover:bg-[#1E293B]'
                      }`}
                    >
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Interactive Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* B. Left Column: Input Sliders & Controls (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Block 1: User Sentiment Signal */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#334155]">
                <div className="flex items-center gap-2.5">
                  <Gauge className="w-4 h-4 text-[#FF4D4D]" />
                  <h2 className="text-base font-bold tracking-tight text-white">
                    1. User Sentiment Signal
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-[#64748B]">
                  LIKERT [1.0 – 7.0]
                </span>
              </div>

              <SliderControl
                label="CES (Customer Effort Score)"
                symbol="CES"
                value={ces}
                min={1.0}
                max={7.0}
                step={0.1}
                accentColor={ces < 5.0 ? 'red' : 'green'}
                statusTag={
                  ces < 5.0
                    ? { text: 'HIGH EFFORT / FRICTION', tone: 'red' }
                    : { text: 'LOW FRICTION / HEALTHY', tone: 'green' }
                }
                onChange={(val) => updateField(setCes, val)}
              />

              <p className="mt-3 text-xs text-[#64748B] leading-relaxed">
                Post-incident survey score on a 1 (high effort/bad) to 7
                (frictionless) Likert scale. Scores below 5.0 indicate end-user
                resistance and support fatigue.
              </p>
            </section>

            {/* Block 2: Operational Friction Drivers */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#334155]">
                <div className="flex items-center gap-2.5">
                  <RefreshCw className="w-4 h-4 text-[#FF4D4D]" />
                  <h2 className="text-base font-bold tracking-tight text-white">
                    2. Operational Friction Drivers
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-[#64748B]">
                  REWORK &amp; BOUNCE TELEMETRY
                </span>
              </div>

              <div className="space-y-6">
                <SliderControl
                  label="Monthly Incidents"
                  symbol="N_incidents"
                  value={totalIncidents}
                  min={100}
                  max={10000}
                  step={50}
                  accentColor="green"
                  onChange={(val) => updateField(setTotalIncidents, val)}
                />

                <SliderControl
                  label="14-Day Reopened Tickets"
                  symbol="N_reopens"
                  value={reopenedTickets}
                  min={0}
                  max={1000}
                  step={10}
                  accentColor={reopenedTickets > totalIncidents * 0.08 ? 'red' : 'green'}
                  onChange={(val) => updateField(setReopenedTickets, val)}
                />

                <SliderControl
                  label="Multi-Tier Transfers (2+ Hops)"
                  symbol="N_transfers"
                  value={tierTransfers}
                  min={0}
                  max={1500}
                  step={10}
                  accentColor={tierTransfers > totalIncidents * 0.12 ? 'red' : 'green'}
                  onChange={(val) => updateField(setTierTransfers, val)}
                />
              </div>

              {/* Real-time inline feedback */}
              <div className="mt-6 pt-4 border-t border-[#334155] flex flex-wrap items-center justify-between gap-2 bg-[#1E293B]/60 px-4 py-3 rounded-md border">
                <span className="text-xs text-[#64748B]">
                  Computed Rework &amp; Transfer Burden:{' '}
                  <span className="font-mono text-white">
                    ({reopenedTickets} + {tierTransfers}) / {totalIncidents}
                  </span>
                </span>
                <span
                  className={`font-mono text-xs font-bold px-2.5 py-1 rounded border ${
                    metrics.frictionIncreasePct > 20
                      ? 'text-[#FF4D4D] bg-[#FF4D4D]/10 border-[#FF4D4D]/30'
                      : 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'
                  }`}
                >
                  Friction Add-on: +{metrics.frictionIncreasePct.toFixed(1)}% (
                  {metrics.frictionMultiplier.toFixed(2)}x)
                </span>
              </div>
            </section>

            {/* Block 3: Velocity & Compliance Metrics */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#334155]">
                <div className="flex items-center gap-2.5">
                  <Sliders className="w-4 h-4 text-[#FF4D4D]" />
                  <h2 className="text-base font-bold tracking-tight text-white">
                    3. Velocity &amp; Compliance Metrics
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-[#64748B]">
                  SLA SPEED VS. TARGET
                </span>
              </div>

              <div className="space-y-6">
                <SliderControl
                  label="SLA Target Resolution Duration"
                  symbol="TTR_tgt"
                  value={ttrTarget}
                  min={1.0}
                  max={24.0}
                  step={0.5}
                  unit="h"
                  accentColor="green"
                  onChange={(val) => updateField(setTtrTarget, val)}
                />

                <SliderControl
                  label="Actual Mean Resolution Duration"
                  symbol="TTR_act"
                  value={ttrActual}
                  min={0.5}
                  max={24.0}
                  step={0.1}
                  unit="h"
                  accentColor={ttrActual <= ttrTarget ? 'green' : 'red'}
                  onChange={(val) => updateField(setTtrActual, val)}
                />

                {/* Calculated Reported SLA Attainment (TTR_act / TTR_tgt) */}
                <div className="pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 p-4 bg-[#1E293B]/60 border border-[#334155] rounded-md">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white tracking-tight">
                          Reported SLA Attainment
                        </span>
                        <span className="font-mono text-[11px] text-[#64748B] bg-[#0F172A] px-1.5 py-0.5 rounded border border-[#334155]">
                          TTR_act / TTR_tgt
                        </span>
                      </div>
                      <div className="text-xs text-[#64748B] font-mono">
                        Calculated: {ttrActual.toFixed(1)}h / {ttrTarget.toFixed(1)}h ={' '}
                        <span className="text-white font-bold">
                          {metrics.efficiencyRatio.toFixed(2)}x
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-sm font-bold px-3 py-1.5 rounded-md border ${
                          metrics.efficiencyRatio <= 1.0
                            ? 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'
                            : 'text-[#FF4D4D] bg-[#FF4D4D]/10 border-[#FF4D4D]/30'
                        }`}
                      >
                        {metrics.slaAttainment.toFixed(1)}% ({metrics.efficiencyRatio.toFixed(2)}x)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* C. Right Column: Live XLA Diagnostics & Impact (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            {/* 1. Hero Metric Card (Primary Output) */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl relative overflow-hidden">
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                  metrics.cei > ces ? 'bg-[#FF4D4D]' : 'bg-[#10B981]'
                }`}
              />

              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  CUMULATIVE EFFORT INDEX (CEI)
                </span>
                {metrics.cei > ces ? (
                  <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded-md bg-[#FF4D4D]/15 text-[#FF4D4D] border border-[#FF4D4D]/40 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    EFFORT MULTIPLIED (+{Math.abs(metrics.ceiDeltaPct).toFixed(0)}%)
                  </span>
                ) : (
                  <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded-md bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/40 flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    EFFORT MITIGATED
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-4 my-4">
                <span className="font-mono text-5xl sm:text-6xl font-black tracking-tight text-white">
                  {metrics.cei.toFixed(2)}
                </span>
                <div className="font-mono text-xs text-[#64748B]">
                  <div>INDEX SCORE</div>
                  <div className="text-white/80">
                    {metrics.diagnosticTitle}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#1E293B] border border-[#334155] rounded-md font-mono text-xs text-white flex items-center justify-between">
                <span>Baseline Survey: {ces.toFixed(1)}</span>
                <span className="text-[#FF4D4D]">-&gt;</span>
                <span className="font-bold">
                  Reality-Adjusted Burden: {metrics.cei.toFixed(2)}
                </span>
              </div>

              <p className="mt-3 text-xs text-[#64748B] leading-relaxed">
                <strong className="text-white">{metrics.diagnosticTitle}:</strong>{' '}
                {metrics.diagnosticDescription}
              </p>
            </section>

            {/* 2. The Watermelon Gap Visual Card */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <GitCompare className="w-4 h-4 text-[#FF4D4D]" />
                  <h3 className="text-sm font-bold tracking-tight text-white uppercase font-mono">
                    THE WATERMELON GAP
                  </h3>
                </div>
                <span
                  className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md border ${
                    metrics.experienceGap >= 25
                      ? 'bg-[#FF4D4D]/15 text-[#FF4D4D] border-[#FF4D4D]/40'
                      : 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40'
                  }`}
                >
                  {metrics.experienceGap.toFixed(1)}% EXPERIENCE GAP
                </span>
              </div>

              {/* Visual Comparison Bars */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-[#64748B]">
                      Reported SLA Attainment (TTR_act / TTR_tgt)
                    </span>
                    <span className="text-[#10B981] font-bold">
                      {metrics.slaAttainment.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-[#1E293B] rounded-md overflow-hidden border border-[#334155]">
                    <div
                      className="h-full bg-[#10B981] transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.max(0, metrics.slaAttainment))}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-[#64748B]">
                      Normalized User Sentiment (CES)
                    </span>
                    <span
                      className={`font-bold ${
                        metrics.normalizedCesPct < 65
                          ? 'text-[#FF4D4D]'
                          : 'text-[#10B981]'
                      }`}
                    >
                      {metrics.normalizedCesPct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-[#1E293B] rounded-md overflow-hidden border border-[#334155]">
                    <div
                      className={`h-full transition-all duration-300 ${
                        metrics.normalizedCesPct < 65
                          ? 'bg-[#FF4D4D]'
                          : 'bg-[#10B981]'
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, metrics.normalizedCesPct)
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Warning Callout */}
              {isWatermelonTrap ? (
                <div className="mt-5 p-3.5 bg-[#FF4D4D]/10 border border-[#FF4D4D]/40 rounded-md flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-[#FF4D4D] shrink-0 mt-0.5" />
                  <p className="text-xs text-white/90 leading-relaxed">
                    <strong className="text-[#FF4D4D] font-bold">
                      Watermelon SLA Trap Detected:
                    </strong>{' '}
                    High ticket clearance speed masks severe downstream handoffs
                    and reopens.
                  </p>
                </div>
              ) : (
                <div className="mt-5 p-3.5 bg-[#10B981]/10 border border-[#10B981]/30 rounded-md flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <p className="text-xs text-white/90 leading-relaxed">
                    <strong className="text-[#10B981] font-bold">
                      Aligned Telemetry:
                    </strong>{' '}
                    Reported SLA compliance closely reflects actual end-user
                    sentiment.
                  </p>
                </div>
              )}
            </section>

            {/* 3. Formula Component Breakdown */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-4 h-4 text-[#FF4D4D]" />
                <h3 className="text-sm font-bold tracking-tight text-white uppercase font-mono">
                  FORMULA COMPONENT BREAKDOWN
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-[#1E293B] border border-[#334155] rounded-md p-3">
                  <div className="text-[10px] font-mono uppercase text-[#64748B] mb-1">
                    1. Raw Effort
                  </div>
                  <div className="font-mono text-base font-bold text-white">
                    CES = {ces.toFixed(1)}
                  </div>
                  <div className="font-mono text-[10px] text-[#64748B] mt-0.5">
                    Survey Base
                  </div>
                </div>

                <div className="bg-[#1E293B] border border-[#334155] rounded-md p-3">
                  <div className="text-[10px] font-mono uppercase text-[#64748B] mb-1">
                    2. Friction Mult.
                  </div>
                  <div className="font-mono text-base font-bold text-[#FF4D4D]">
                    {metrics.frictionMultiplier.toFixed(2)}x
                  </div>
                  <div className="font-mono text-[10px] text-[#64748B] mt-0.5">
                    +{metrics.frictionIncreasePct.toFixed(1)}% drag
                  </div>
                </div>

                <div className="bg-[#1E293B] border border-[#334155] rounded-md p-3">
                  <div className="text-[10px] font-mono uppercase text-[#64748B] mb-1">
                    3. Efficiency
                  </div>
                  <div
                    className={`font-mono text-base font-bold ${
                      metrics.efficiencyRatio <= 1.0
                        ? 'text-[#10B981]'
                        : 'text-[#FF4D4D]'
                    }`}
                  >
                    {metrics.efficiencyRatio.toFixed(2)}x
                  </div>
                  <div className="font-mono text-[10px] text-[#64748B] mt-0.5">
                    TTR Ratio
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#111111] border border-[#334155] rounded-md font-mono text-xs text-white text-center overflow-x-auto">
                CEI = [{ces.toFixed(1)}] * [
                {metrics.frictionMultiplier.toFixed(2)}] * [
                {metrics.efficiencyRatio.toFixed(2)}] ={' '}
                <span className="text-[#FF4D4D] font-bold">
                  {metrics.cei.toFixed(2)}
                </span>
              </div>
            </section>

            {/* 4. 2x2 Behavioral Taxonomy Indicator */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#FF4D4D]" />
                  <h3 className="text-sm font-bold tracking-tight text-white uppercase font-mono">
                    2x2 BEHAVIORAL TAXONOMY
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-[#64748B]">
                  ACTIVE: {metrics.quadrantId}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Q1: High-Touch Efficiency */}
                <div
                  className={`p-3.5 rounded-md border transition-all ${
                    metrics.quadrantId === 'Q1'
                      ? 'bg-[#10B981]/15 border-[#10B981] text-white shadow-lg'
                      : 'bg-[#1E293B]/50 border-[#334155] text-[#64748B]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                    <span className="font-bold">Q1 // SLA ≥ 90%, CES ≥ 5</span>
                    {metrics.quadrantId === 'Q1' && (
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-white">
                    High-Touch Efficiency
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Balanced speed &amp; low friction
                  </div>
                </div>

                {/* Q2: High-Touch Inefficiency */}
                <div
                  className={`p-3.5 rounded-md border transition-all ${
                    metrics.quadrantId === 'Q2'
                      ? 'bg-[#FF4D4D]/15 border-[#FF4D4D] text-white shadow-lg'
                      : 'bg-[#1E293B]/50 border-[#334155] text-[#64748B]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                    <span className="font-bold">Q2 // SLA &lt; 90%, CES ≥ 5</span>
                    {metrics.quadrantId === 'Q2' && (
                      <span className="w-2 h-2 rounded-full bg-[#FF4D4D]" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-white">
                    High-Touch Inefficiency
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Users satisfied but waiting
                  </div>
                </div>

                {/* Q3: Operational Breakdown */}
                <div
                  className={`p-3.5 rounded-md border transition-all ${
                    metrics.quadrantId === 'Q3'
                      ? 'bg-[#FF4D4D]/15 border-[#FF4D4D] text-white shadow-lg'
                      : 'bg-[#1E293B]/50 border-[#334155] text-[#64748B]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                    <span className="font-bold">Q3 // SLA &lt; 90%, CES &lt; 5</span>
                    {metrics.quadrantId === 'Q3' && (
                      <span className="w-2 h-2 rounded-full bg-[#FF4D4D]" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-white">
                    Operational Breakdown
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Missed targets &amp; high struggle
                  </div>
                </div>

                {/* Q4: Watermelon Gaming Trap */}
                <div
                  className={`p-3.5 rounded-md border transition-all ${
                    metrics.quadrantId === 'Q4'
                      ? 'bg-[#FF4D4D]/20 border-[#FF4D4D] text-white shadow-lg shadow-[#FF4D4D]/10'
                      : 'bg-[#1E293B]/50 border-[#334155] text-[#64748B]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                    <span
                      className={`font-bold ${
                        metrics.quadrantId === 'Q4' ? 'text-[#FF4D4D]' : ''
                      }`}
                    >
                      Q4 // SLA ≥ 90%, CES &lt; 5
                    </span>
                    {metrics.quadrantId === 'Q4' && (
                      <span className="w-2 h-2 rounded-full bg-[#FF4D4D] animate-ping" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-white">
                    Watermelon Gaming Trap
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Green SLA hides user friction
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Actionable Next Step Card */}
            <section className="bg-[#0F172A] border border-[#334155] rounded-xl p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-2">
                <ShieldAlert className="w-4 h-4 text-[#FF4D4D]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  EXECUTIVE REMEDIATION PROTOCOL
                </span>
              </div>

              <div className="text-xs font-mono text-[#FF4D4D] mb-2">
                {metrics.quadrantTitle}
              </div>

              <p className="text-sm text-white/90 leading-relaxed mb-4">
                {metrics.recommendation}
              </p>

              <div className="p-4 bg-[#1E293B]/80 border border-[#334155] rounded-md space-y-3">
                <p className="text-xs text-white/90 leading-relaxed">
                  Want the <strong className="text-white">Sample XLA Survey &amp; Audit Protocol</strong>? Email me directly and I will gladly provide the sample survey and the protocol for your team:
                </p>
                <a
                  href="mailto:pguarisma@itoutcomes.ca?subject=Request%3A%20Sample%20XLA%20Survey%20%26%20Audit%20Protocol"
                  className="w-full py-2.5 px-4 bg-[#FF4D4D] hover:bg-[#e63e3e] text-white font-mono text-xs font-bold tracking-wider rounded-md transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#FF4D4D]/20 cursor-pointer"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>pguarisma@itoutcomes.ca</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CumulativeEffortCalculator;
