"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  LineChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PlanId } from "@/data/ledgeryak";

interface HeroProps {
  onSelectPlan: (planId: PlanId) => void;
}

const MINI_LEDGER_BARS = [
  { month: "Oct", revenue: 68, cash: "$482K" },
  { month: "Nov", revenue: 74, cash: "$504K" },
  { month: "Dec", revenue: 81, cash: "$538K" },
  { month: "Jan", revenue: 79, cash: "$561K" },
  { month: "Feb", revenue: 88, cash: "$602K" },
  { month: "Mar", revenue: 96, cash: "$648K" },
];

export function Hero({ onSelectPlan }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeBarIndex, setActiveBarIndex] = useState<number>(5);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 220,
    damping: 24,
  });

  const badgeX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 25,
  });
  const badgeY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 25,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeBar = MINI_LEDGER_BARS[activeBarIndex];

  return (
    <section className="relative overflow-hidden bg-ledger-grid pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-emerald-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-forest/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-forest shadow-xs backdrop-blur-xs">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Subscription Bookkeeping • $200 to $600/mo</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Clean books every month.{" "}
            <span className="bg-gradient-to-r from-forest via-emerald-700 to-emerald-500 bg-clip-text text-transparent">
              Financial models
            </span>{" "}
            when you scale.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Ledgeryak pairs dedicated bookkeepers with live financial automation—all
            for a flat monthly subscription starting at{" "}
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              $200/mo
            </span>{" "}
            and capped at{" "}
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              $600/mo
            </span>{" "}
            with full forecasting &amp; 3-statement financial modeling.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              href="#pricing"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="btn-sheen group inline-flex items-center gap-2.5 rounded-xl bg-forest px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest/20 transition-shadow hover:bg-forest-dark hover:shadow-xl hover:shadow-emerald-900/25"
            >
              <span>View Plans — From $200/mo</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href="#forecasting"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-emerald-500/60 hover:bg-emerald-50/40"
            >
              <LineChart className="h-4 w-4 text-emerald-600 transition-transform duration-200 group-hover:scale-110" />
              <span>Explore $600 Modeling</span>
            </motion.a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              No hourly surprise bills
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Cancel or switch tiers anytime
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Read-only bank security
            </span>
          </div>
        </motion.div>

        {/* Right Interactive 3D-Tilt Dashboard Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
          style={{ perspective: 1100 }}
        >
          <motion.div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={
              prefersReducedMotion
                ? undefined
                : { rotateX, rotateY, transformStyle: "preserve-3d" }
            }
            className="relative rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Ledgeryak Command Ledger
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                  March Close &amp; Cash Runway
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200/80">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                100% Reconciled
              </span>
            </div>

            {/* Key Metrics Row */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="rounded-xl border border-slate-200/80 bg-alabaster p-3.5 transition-colors hover:border-emerald-300"
              >
                <p className="text-[11px] font-medium text-slate-500">
                  Cash Balance
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums sm:text-xl">
                  {activeBar.cash}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-emerald-600">
                  +8.4% vs Feb
                </p>
              </motion.div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="rounded-xl border border-slate-200/80 bg-alabaster p-3.5 transition-colors hover:border-emerald-300"
              >
                <p className="text-[11px] font-medium text-slate-500">
                  Projected Runway
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums sm:text-xl">
                  24.2 mo
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-emerald-600">
                  Base scenario
                </p>
              </motion.div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="rounded-xl border border-slate-200/80 bg-alabaster p-3.5 transition-colors hover:border-emerald-300"
              >
                <p className="text-[11px] font-medium text-slate-500">
                  Close Speed
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums sm:text-xl">
                  Day 7
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  Advisory Pro
                </p>
              </motion.div>
            </div>

            {/* Interactive Hoverable Bar Chart */}
            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  6-Month Reconciled Cash Trajectory
                </span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {activeBar.month}: {activeBar.cash}
                </span>
              </div>

              <div className="mt-4 flex h-32 items-end gap-2.5">
                {MINI_LEDGER_BARS.map((bar, index) => {
                  const isActive = index === activeBarIndex;
                  return (
                    <button
                      key={bar.month}
                      type="button"
                      onMouseEnter={() => setActiveBarIndex(index)}
                      onFocus={() => setActiveBarIndex(index)}
                      onClick={() => setActiveBarIndex(index)}
                      className="group flex flex-1 flex-col items-center gap-2 cursor-pointer focus:outline-none"
                      aria-label={`${bar.month} cash balance ${bar.cash}`}
                    >
                      <div className="relative flex h-24 w-full items-end">
                        <motion.div
                          animate={{
                            height: `${bar.revenue}%`,
                          }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`w-full rounded-t-lg transition-colors duration-200 ${
                            isActive
                              ? "bg-gradient-to-t from-forest to-emerald-500 shadow-md shadow-emerald-500/20"
                              : "bg-slate-200 group-hover:bg-emerald-300"
                          }`}
                        />
                      </div>
                      <span
                        className={`font-mono text-[11px] font-medium transition-colors ${
                          isActive ? "text-forest font-bold" : "text-slate-500"
                        }`}
                      >
                        {bar.month}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Quick CTA strip inside card */}
            <div className="mt-4 flex items-center justify-between rounded-xl bg-forest px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <TrendingUp className="h-4 w-4 text-mint-glow" />
                <span className="text-xs font-medium sm:text-sm">
                  3-Statement Modeling unlocked at{" "}
                  <strong className="font-mono tabular-nums">$600/mo</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectPlan("advisory")}
                className="text-xs font-semibold text-mint-glow hover:underline cursor-pointer"
              >
                Select Pro →
              </button>
            </div>
          </motion.div>

          {/* Parallax Floating Badge Top-Right */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: badgeX, y: badgeY }}
            className="pointer-events-none absolute -top-4 -right-2 hidden rounded-xl border border-emerald-200 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-xs sm:flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span className="text-xs font-semibold text-slate-800">
              Starting at <span className="font-mono text-forest">$200/mo</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
