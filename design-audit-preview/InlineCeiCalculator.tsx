import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

interface CalculatorInputs {
  ces: number;
  totalIncidents: number;
  reopenedTickets: number;
  tierTransfers: number;
  ttrActual: number;
  ttrTarget: number;
}

interface PresetScenario {
  id: string;
  label: string;
  values: CalculatorInputs;
}

const PRESETS: PresetScenario[] = [
  {
    id: 'watermelon',
    label: 'Watermelon Trap',
    values: {
      ces: 2.8,
      totalIncidents: 1000,
      reopenedTickets: 220,
      tierTransfers: 310,
      ttrActual: 3.8,
      ttrTarget: 4.0,
    },
  },
  {
    id: 'frictionless',
    label: 'Frictionless Operation',
    values: {
      ces: 6.2,
      totalIncidents: 1000,
      reopenedTickets: 15,
      tierTransfers: 20,
      ttrActual: 3.0,
      ttrTarget: 4.0,
    },
  },
  {
    id: 'breakdown',
    label: 'Operational Breakdown',
    values: {
      ces: 2.2,
      totalIncidents: 1000,
      reopenedTickets: 420,
      tierTransfers: 480,
      ttrActual: 7.5,
      ttrTarget: 4.0,
    },
  },
  {
    id: 'inefficiency',
    label: 'High-Touch Inefficiency',
    values: {
      ces: 5.8,
      totalIncidents: 800,
      reopenedTickets: 40,
      tierTransfers: 50,
      ttrActual: 6.2,
      ttrTarget: 4.0,
    },
  },
];

interface SliderRowProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  accent: 'red' | 'emerald';
  helper?: string;
  onChange: (val: number) => void;
}

const SliderRow: React.FC<SliderRowProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  unit = '',
  accent,
  helper,
  onChange,
}) => {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const fillColor = accent === 'emerald' ? '#10b981' : '#ff4d4d';

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    if (!Number.isNaN(parsed)) {
      onChange(Math.min(max, Math.max(min, parsed)));
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="dap-sm font-medium text-slate-200">
          {label}
        </label>
        <div className="flex items-center gap-1.5 shrink-0">
          <input
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleNumberInput}
            className="w-24 bg-[#0f172a] border border-slate-700/80 focus:border-[#ff4d4d] focus:outline-none rounded-md px-2.5 py-1 text-right dap-sm font-semibold text-white dap-tabular transition-colors"
          />
          {unit ? (
            <span className="dap-sm text-slate-400 dap-tabular w-4">{unit}</span>
          ) : null}
        </div>
      </div>

      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{
          background: `linear-gradient(to right, ${fillColor} 0%, ${fillColor} ${pct}%, #1e293b ${pct}%, #1e293b 100%)`,
        }}
        className="w-full dap-slider"
      />

      {helper ? (
        <p className="dap-sm text-slate-400">{helper}</p>
      ) : null}
    </div>
  );
};

export const InlineCeiCalculator: React.FC = () => {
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

    const frictionRatio = (reopenedTickets + tierTransfers) / safeIncidents;
    const frictionMultiplier = 1 + frictionRatio;
    const frictionIncreasePct = frictionRatio * 100;

    const efficiencyRatio = ttrActual / safeTarget;
    const slaAttainment = efficiencyRatio * 100;

    const cei = ces * frictionMultiplier * efficiencyRatio;
    const normalizedCesPct = ((ces - 1) / 6) * 100;
    const experienceGap = slaAttainment - normalizedCesPct;
    const ceiDeltaPct = ces > 0 ? ((cei - ces) / ces) * 100 : 0;

    let diagnosticTitle = 'Zero operational friction';
    let diagnosticDescription =
      'Frictionless handoffs, zero reopens, and exact SLA alignment.';
    let isElevatedEffort = false;

    if (cei - ces > 0.005) {
      diagnosticTitle = 'Process drag inflation';
      diagnosticDescription =
        'Reopens and ticket bouncing multiply perceived effort beyond the baseline survey score.';
      isElevatedEffort = true;
    } else if (ces - cei > 0.005) {
      diagnosticTitle = 'Velocity mitigation';
      diagnosticDescription =
        'Fast operational resolution is offsetting an otherwise difficult support experience.';
      isElevatedEffort = false;
    }

    let quadrantTitle = 'Quadrant IV: Watermelon Gaming Trap';
    let quadrantSubtitle = 'High SLA compliance hides reopens and user friction.';
    let recommendation =
      'Audit premature closures and freeze raw velocity bonuses. Run friction audits across multi-tier handoffs.';
    let statusTone: 'red' | 'amber' | 'emerald' = 'red';

    if (slaAttainment >= 90 && ces < 5.0) {
      quadrantTitle = 'Quadrant IV: Watermelon Gaming Trap';
      quadrantSubtitle = 'High SLA compliance hides reopens and user friction.';
      recommendation =
        'Audit premature closures and freeze raw velocity bonuses. Run friction audits across multi-tier handoffs.';
      statusTone = 'red';
    } else if (slaAttainment >= 90 && ces >= 5.0) {
      quadrantTitle = 'Quadrant I: High-Touch Efficiency';
      quadrantSubtitle = 'Balanced resolution speed and low user friction.';
      recommendation =
        'Codify current L1/L2 resolution workflows as your XLA standard and report outcome scorecards monthly.';
      statusTone = 'emerald';
    } else if (slaAttainment < 90 && ces < 5.0) {
      quadrantTitle = 'Quadrant III: Operational Breakdown';
      quadrantSubtitle = 'Tickets miss targets while users struggle.';
      recommendation =
        'Triage multi-tier escalation bottlenecks immediately and remove queue ping-pong before enforcing speed targets.';
      statusTone = 'red';
    } else {
      quadrantTitle = 'Quadrant II: High-Touch Inefficiency';
      quadrantSubtitle = 'Users feel supported, but wait times exceed targets.';
      recommendation =
        'Keep technician quality intact while automating repetitive requests to bring resolution time within target.';
      statusTone = 'amber';
    }

    // Gauge arc calculation: map CEI 0..10 to 0..100% of semicircle
    const gaugeProgress = Math.min(1, Math.max(0, cei / 10));

    return {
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
      isElevatedEffort,
      quadrantTitle,
      quadrantSubtitle,
      recommendation,
      statusTone,
      gaugeProgress,
    };
  }, [ces, totalIncidents, reopenedTickets, tierTransfers, ttrActual, ttrTarget]);

  const gaugeArcLength = 251.33; // pi * r (r = 80)
  const gaugeOffset = gaugeArcLength * (1 - metrics.gaugeProgress);
  const gaugeColor =
    metrics.statusTone === 'emerald'
      ? '#10b981'
      : metrics.statusTone === 'amber'
        ? '#f59e0b'
        : '#ff4d4d';

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden">
      {/* Preset Segmented Bar */}
      <div className="px-6 sm:px-8 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2" role="tablist" aria-label="CEI scenario presets">
          {PRESETS.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => loadPreset(preset)}
                className={`relative py-2 dap-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {preset.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[17px] h-0.5 bg-[#ff4d4d]" />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => loadPreset(PRESETS[0])}
          className="inline-flex items-center gap-1.5 dap-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset default
        </button>
      </div>

      {/* Two-Column Live Workspace: Controls Left, Live Gauge & Diagnostics Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        {/* LEFT COLUMN: Slider / Input Controls */}
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-8">
          {/* Group 1 */}
          <div className="space-y-4">
            <h3 className="dap-body font-bold text-white">
              User sentiment signal
            </h3>
            <SliderRow
              id="dap-ces-input"
              label="Customer Effort Score (1 to 7 scale)"
              value={ces}
              min={1.0}
              max={7.0}
              step={0.1}
              accent={ces < 5.0 ? 'red' : 'emerald'}
              helper="Scores below 5.0 indicate end-user resistance and support fatigue."
              onChange={(val) => updateField(setCes, val)}
            />
          </div>

          <hr className="border-slate-800" />

          {/* Group 2 */}
          <div className="space-y-5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="dap-body font-bold text-white">
                Operational friction drivers
              </h3>
              <span className="dap-sm font-semibold dap-tabular text-slate-300">
                +{metrics.frictionIncreasePct.toFixed(1)}% drag ({metrics.frictionMultiplier.toFixed(2)}x)
              </span>
            </div>

            <SliderRow
              id="dap-incidents-input"
              label="Monthly incidents"
              value={totalIncidents}
              min={100}
              max={10000}
              step={50}
              accent="emerald"
              onChange={(val) => updateField(setTotalIncidents, val)}
            />

            <SliderRow
              id="dap-reopened-input"
              label="14-day reopened tickets"
              value={reopenedTickets}
              min={0}
              max={1000}
              step={5}
              accent={reopenedTickets > totalIncidents * 0.08 ? 'red' : 'emerald'}
              onChange={(val) => updateField(setReopenedTickets, val)}
            />

            <SliderRow
              id="dap-transfers-input"
              label="Multi-tier transfers (2+ hops)"
              value={tierTransfers}
              min={0}
              max={1500}
              step={5}
              accent={tierTransfers > totalIncidents * 0.12 ? 'red' : 'emerald'}
              onChange={(val) => updateField(setTierTransfers, val)}
            />
          </div>

          <hr className="border-slate-800" />

          {/* Group 3 */}
          <div className="space-y-5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="dap-body font-bold text-white">
                Velocity and SLA target
              </h3>
              <span className="dap-sm font-semibold dap-tabular text-slate-300">
                {metrics.efficiencyRatio.toFixed(2)}x ratio
              </span>
            </div>

            <SliderRow
              id="dap-ttr-target-input"
              label="SLA target resolution time"
              value={ttrTarget}
              min={1.0}
              max={24.0}
              step={0.5}
              unit="h"
              accent="emerald"
              onChange={(val) => updateField(setTtrTarget, val)}
            />

            <SliderRow
              id="dap-ttr-actual-input"
              label="Actual mean resolution time"
              value={ttrActual}
              min={0.5}
              max={24.0}
              step={0.1}
              unit="h"
              accent={ttrActual <= ttrTarget ? 'emerald' : 'red'}
              onChange={(val) => updateField(setTtrActual, val)}
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Real-Time CEI Score & XLA Status Gauge */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-8 bg-[#0d1424]">
          {/* Gauge + Primary CEI Readout */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-800">
              <div className="space-y-2">
                <p className="dap-sm font-semibold text-slate-400">
                  Cumulative Effort Index (CEI)
                </p>
                <div className="flex items-baseline gap-3">
                  <span
                    className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white dap-tabular leading-none"
                    data-testid="cei-live-score"
                  >
                    {metrics.cei.toFixed(2)}
                  </span>
                  <span
                    className={`dap-sm font-semibold dap-tabular ${
                      metrics.isElevatedEffort ? 'text-[#ff4d4d]' : 'text-emerald-400'
                    }`}
                  >
                    {metrics.isElevatedEffort
                      ? `+${Math.abs(metrics.ceiDeltaPct).toFixed(0)}% vs. survey`
                      : `${metrics.ceiDeltaPct.toFixed(0)}% vs. survey`}
                  </span>
                </div>
                <p className="dap-sm text-slate-300 max-w-sm">
                  <strong className="text-white font-semibold">{metrics.diagnosticTitle}:</strong>{' '}
                  {metrics.diagnosticDescription}
                </p>
              </div>

              {/* Live SVG XLA Status Gauge */}
              <div className="shrink-0 flex flex-col items-center">
                <svg
                  viewBox="0 0 200 118"
                  className="w-44 h-28 overflow-visible"
                  role="img"
                  aria-label={`CEI status gauge reading ${metrics.cei.toFixed(2)} out of 10`}
                >
                  {/* Background track */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* Active value arc */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke={gaugeColor}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={gaugeArcLength}
                    strokeDashoffset={gaugeOffset}
                    style={{
                      transition: 'stroke-dashoffset 220ms cubic-bezier(0.22, 1, 0.36, 1), stroke 220ms ease',
                    }}
                  />
                  <text
                    x="100"
                    y="84"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="24"
                    fontWeight="800"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    {metrics.cei.toFixed(2)}
                  </text>
                  <text
                    x="100"
                    y="104"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="13"
                    fontWeight="500"
                  >
                    XLA effort gauge
                  </text>
                </svg>
              </div>
            </div>

            {/* Watermelon Gap Comparison Bars */}
            <div className="py-7 border-b border-slate-800 space-y-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="dap-body font-bold text-white">
                  Watermelon gap comparison
                </h3>
                <span
                  className={`dap-sm font-bold dap-tabular ${
                    metrics.experienceGap >= 25 ? 'text-[#ff4d4d]' : 'text-emerald-400'
                  }`}
                >
                  {metrics.experienceGap >= 0 ? '+' : ''}
                  {metrics.experienceGap.toFixed(1)}% gap
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between dap-sm mb-1.5">
                    <span className="text-slate-300">Reported SLA attainment</span>
                    <span className="font-bold text-emerald-400 dap-tabular">
                      {metrics.slaAttainment.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 transition-[width] duration-200"
                      style={{
                        width: `${Math.min(100, Math.max(0, metrics.slaAttainment))}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between dap-sm mb-1.5">
                    <span className="text-slate-300">Normalized user sentiment (CES)</span>
                    <span
                      className={`font-bold dap-tabular ${
                        metrics.normalizedCesPct < 65 ? 'text-[#ff4d4d]' : 'text-emerald-400'
                      }`}
                    >
                      {metrics.normalizedCesPct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-[width] duration-200 ${
                        metrics.normalizedCesPct < 65 ? 'bg-[#ff4d4d]' : 'bg-emerald-400'
                      }`}
                      style={{
                        width: `${Math.min(100, Math.max(0, metrics.normalizedCesPct))}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Formula Factors Strip (Borderless 3-column typographic strip) */}
            <div className="py-7 border-b border-slate-800 grid grid-cols-3 gap-4">
              <div>
                <div className="dap-sm text-slate-400">Survey base</div>
                <div className="dap-body font-bold text-white dap-tabular mt-1">
                  {ces.toFixed(1)} CES
                </div>
              </div>
              <div>
                <div className="dap-sm text-slate-400">Friction factor</div>
                <div className="dap-body font-bold text-white dap-tabular mt-1">
                  {metrics.frictionMultiplier.toFixed(2)}x
                </div>
              </div>
              <div>
                <div className="dap-sm text-slate-400">Velocity ratio</div>
                <div className="dap-body font-bold text-white dap-tabular mt-1">
                  {metrics.efficiencyRatio.toFixed(2)}x
                </div>
              </div>
            </div>
          </div>

          {/* Quadrant Status & Recommended Action */}
          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5">
              {metrics.statusTone === 'emerald' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    metrics.statusTone === 'amber' ? 'text-amber-400' : 'text-[#ff4d4d]'
                  }`}
                />
              )}
              <div>
                <div className="dap-body font-bold text-white">
                  {metrics.quadrantTitle}
                </div>
                <p className="dap-sm text-slate-300 mt-0.5">
                  {metrics.quadrantSubtitle}
                </p>
              </div>
            </div>
            <p className="dap-sm text-slate-400 pl-7">
              <strong className="text-slate-200 font-semibold">Recommended action:</strong>{' '}
              {metrics.recommendation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
