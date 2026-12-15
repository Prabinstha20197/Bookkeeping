"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BarChart3, Sparkles, TrendingUp } from "lucide-react";
import {
  FORECAST_SCENARIOS,
  PlanId,
  ScenarioKey,
} from "@/data/ledgeryak";

interface ForecastingShowcaseProps {
  onSelectPlan: (planId: PlanId) => void;
}

const SCENARIO_KEYS: ScenarioKey[] = ["conservative", "base", "upside"];

export function ForecastingShowcase({ onSelectPlan }: ForecastingShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>("base");
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number>(8);

  const scenario = FORECAST_SCENARIOS[scenarioKey];
  const months = scenario.months;

  // Chart coordinate math (SVG viewBox 0 0 720 260)
  const chartW = 720;
  const chartH = 260;
  const padX = 36;
  const padTop = 28;
  const padBottom = 34;
  const plotW = chartW - padX * 2;
  const plotH = chartH - padTop - padBottom;

  const minCash = 480;
  const maxCash = 1020;

  const points = months.map((m, i) => {
    const x = padX + (i / (months.length - 1)) * plotW;
    const normY = (m.cashBalance - minCash) / (maxCash - minCash);
    const y = padTop + plotH - normY * plotH;
    return { x, y, ...m };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + plotH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const activePoint = points[hoveredMonthIdx] ?? points[0];

  return (
    <section
      id="forecasting"
      className="relative overflow-hidden bg-navy-deep bg-dark-ledger-grid py-20 text-white sm:py-28"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[420px] w-[420px] rounded-full bg-emerald-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-10 h-[360px] w-[360px] rounded-full bg-forest/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-mint-glow">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Included in Advisory Pro ($600/mo)</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Interactive Forecasting &amp; 3-Statement Financial Modeling.
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Don&apos;t just look backward at last month&apos;s receipts. Toggle
              between live scenarios below and hover any month to see how your
              Ledgeryak controller tracks runway, burn, and ending cash.
            </p>
          </div>

          {/* Scenario Switcher with gliding layoutId pill */}
          <div
            role="tablist"
            aria-label="Forecast Scenarios"
            className="inline-flex self-start rounded-xl border border-slate-700/80 bg-slate-900/80 p-1.5 backdrop-blur-xs"
          >
            {SCENARIO_KEYS.map((key) => {
              const active = scenarioKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScenarioKey(key)}
                  className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    active ? "text-navy-deep" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="scenario-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-mint-glow"
                    />
                  )}
                  <span className="relative z-10">
                    {FORECAST_SCENARIOS[key].label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Dashboard Panel */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left KPI Stack */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
            {[
              { label: "Projected Runway", value: scenario.runwayMonths },
              { label: "12-Month Ending Cash", value: scenario.endingCash },
              { label: "Target Gross Margin", value: scenario.grossMargin },
              { label: "MRR Growth Rate", value: scenario.mrrGrowth },
            ].map((kpi) => (
              <motion.div
                key={kpi.label}
                whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 transition-colors hover:border-emerald-500/50"
              >
                <p className="text-xs font-medium text-slate-400">{kpi.label}</p>
                <motion.p
                  key={`${scenarioKey}-${kpi.value}`}
                  initial={prefersReducedMotion ? false : { opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl"
                >
                  {kpi.value}
                </motion.p>
              </motion.div>
            ))}
          </div>

          {/* Right Interactive Chart */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7 lg:col-span-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-mint-glow">
                  {scenario.label} Model • 12-Month Cash Projection
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {scenario.subtitle}
                </p>
              </div>

              {/* Hovered Month Live Readout */}
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-right">
                <p className="text-[11px] font-medium text-slate-300">
                  {activePoint.month} Projected Cash
                </p>
                <p className="font-mono text-lg font-bold text-mint-glow tabular-nums">
                  ${activePoint.cashBalance}K
                </p>
              </div>
            </div>

            {/* Interactive SVG Area Chart */}
            <div className="relative mt-6">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full overflow-visible"
                role="img"
                aria-label={`12-month cash flow forecast chart for ${scenario.label} scenario`}
              >
                <defs>
                  <linearGradient id="cashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#34D399" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal gridlines */}
                {[550, 700, 850, 1000].map((val) => {
                  const normY = (val - minCash) / (maxCash - minCash);
                  const y = padTop + plotH - normY * plotH;
                  return (
                    <g key={val}>
                      <line
                        x1={padX}
                        y1={y}
                        x2={chartW - padX}
                        y2={y}
                        stroke="rgba(148,163,184,0.14)"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={0}
                        y={y + 4}
                        fill="#64748B"
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                      >
                        ${val}K
                      </text>
                    </g>
                  );
                })}

                {/* Area fill */}
                <motion.path
                  d={areaPath}
                  fill="url(#cashAreaGrad)"
                  initial={false}
                  animate={{ d: areaPath }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Line stroke */}
                <motion.path
                  d={linePath}
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{ d: linePath }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Active vertical crosshair */}
                <line
                  x1={activePoint.x}
                  y1={padTop}
                  x2={activePoint.x}
                  y2={padTop + plotH}
                  stroke="rgba(52, 211, 153, 0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* Data points + hover hit targets */}
                {points.map((pt, idx) => {
                  const isActive = idx === hoveredMonthIdx;
                  return (
                    <g
                      key={pt.month}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredMonthIdx(idx)}
                      onClick={() => setHoveredMonthIdx(idx)}
                    >
                      {/* Wide invisible hit column for effortless hover */}
                      <rect
                        x={pt.x - plotW / 24}
                        y={padTop}
                        width={plotW / 12}
                        height={plotH + 24}
                        fill="transparent"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 7 : 4}
                        fill={isActive ? "#34D399" : "#0B1320"}
                        stroke="#34D399"
                        strokeWidth={isActive ? 3 : 2}
                        className="transition-all duration-150"
                      />
                      <text
                        x={pt.x}
                        y={chartH - 8}
                        textAnchor="middle"
                        fill={isActive ? "#34D399" : "#94A3B8"}
                        fontSize="11"
                        fontWeight={isActive ? "700" : "500"}
                        fontFamily="var(--font-mono)"
                      >
                        {pt.month}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Month Inspector Bar */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 sm:grid-cols-4">
              <div>
                <p className="text-[11px] text-slate-400">Selected Month</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-white">
                  {activePoint.month} 2027
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Projected Revenue</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-emerald-400 tabular-nums">
                  ${activePoint.revenue}K
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Operating Expenses</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-200 tabular-nums">
                  ${activePoint.expenses}K
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Net Cash Impact</p>
                <p
                  className={`mt-0.5 font-mono text-sm font-bold tabular-nums ${
                    activePoint.netBurn >= 0
                      ? "text-mint-glow"
                      : "text-amber-300"
                  }`}
                >
                  {activePoint.netBurn >= 0 ? "+" : ""}
                  ${activePoint.netBurn}K/mo
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <BarChart3 className="h-4 w-4 text-mint-glow" />
                  Budget vs. Actuals variance
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-mint-glow" />
                  3-Statement linked drivers
                </span>
              </div>

              <motion.button
                type="button"
                onClick={() => onSelectPlan("advisory")}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-mint-glow px-5 py-2.5 text-sm font-semibold text-navy-deep shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                <span>Get Advisory Pro ($600/mo)</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
