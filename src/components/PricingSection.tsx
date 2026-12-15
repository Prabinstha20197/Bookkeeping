"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  PlanId,
  SUBSCRIPTION_PLANS,
  SubscriptionPlan,
} from "@/data/ledgeryak";

interface PricingSectionProps {
  onSelectPlan: (planId: PlanId) => void;
}

interface PlanCardProps {
  plan: SubscriptionPlan;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}

function PlanCard({
  plan,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: PlanCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const innerCard = (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        onHoverStart();
        setSpotlight((prev) => ({ ...prev, active: true }));
      }}
      onMouseLeave={() => {
        onHoverEnd();
        setSpotlight((prev) => ({ ...prev, active: false }));
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -8 }}
      animate={{
        opacity: isDimmed ? 0.88 : 1,
      }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.15rem] p-7 transition-shadow duration-300 ${
        plan.isTopTier
          ? "bg-navy-deep text-white shadow-2xl shadow-forest/20"
          : plan.isPopular
            ? "border-2 border-forest bg-white text-slate-900 shadow-xl shadow-forest/10"
            : "border border-slate-200 bg-white text-slate-900 shadow-sm hover:border-emerald-400 hover:shadow-xl hover:shadow-slate-900/10"
      }`}
    >
      {/* Cursor-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: plan.isTopTier
            ? `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(52, 211, 153, 0.16), transparent 70%)`
            : `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(16, 185, 129, 0.10), transparent 70%)`,
        }}
      />

      {/* Top row: name + badge */}
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              plan.isTopTier ? "text-mint-glow" : "text-emerald-700"
            }`}
          >
            {plan.tagline}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold">{plan.name}</h3>
        </div>

        {plan.badge && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold whitespace-nowrap ${
              plan.isTopTier
                ? "bg-emerald-500/20 text-mint-glow border border-emerald-400/40"
                : "bg-forest text-white"
            }`}
          >
            {plan.isTopTier && <Sparkles className="h-3 w-3" />}
            {plan.badge}
          </span>
        )}
      </div>

      {/* Price */}
      <div className="relative mt-6 flex items-baseline gap-1.5">
        <span className="font-mono text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
          ${plan.price}
        </span>
        <span
          className={`text-sm font-medium ${
            plan.isTopTier ? "text-slate-300" : "text-slate-500"
          }`}
        >
          /month
        </span>
      </div>

      <p
        className={`relative mt-3 text-sm leading-relaxed ${
          plan.isTopTier ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {plan.description}
      </p>

      {plan.highlightNote && (
        <div className="relative mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-mint-glow">
          ★ {plan.highlightNote}
        </div>
      )}

      {/* Divider */}
      <div
        className={`relative my-6 h-px ${
          plan.isTopTier ? "bg-slate-800" : "bg-slate-200/80"
        }`}
      />

      {/* Feature List */}
      <ul className="relative flex-1 space-y-3.5">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-start gap-3 text-sm">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-110 ${
                plan.isTopTier
                  ? "bg-emerald-500/20 text-mint-glow"
                  : "bg-emerald-100 text-forest"
              }`}
            >
              <Check className="h-3.5 w-3.5" />
            </span>
            <span
              className={plan.isTopTier ? "text-slate-200" : "text-slate-700"}
            >
              {feat}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <div className="relative mt-8">
        <motion.button
          type="button"
          onClick={onSelect}
          whileTap={{ scale: 0.98 }}
          className={`btn-sheen group/btn flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
            plan.isTopTier
              ? "bg-emerald-500 text-navy-deep hover:bg-mint-glow shadow-lg shadow-emerald-500/20"
              : plan.isPopular
                ? "bg-forest text-white hover:bg-forest-dark shadow-md shadow-forest/20"
                : "border border-slate-300 bg-alabaster text-slate-900 hover:border-forest hover:bg-forest hover:text-white"
          }`}
        >
          <span>{plan.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </motion.button>
      </div>
    </motion.div>
  );

  if (plan.isTopTier) {
    return (
      <div className="pro-tier-border rounded-2xl p-[2px] shadow-2xl shadow-emerald-950/20">
        {innerCard}
      </div>
    );
  }

  return innerCard;
}

const COMPARISON_ROWS: {
  label: string;
  key: keyof SubscriptionPlan["deliverables"];
}[] = [
  { label: "Monthly Close Cadence", key: "closeCadence" },
  { label: "Bank & Processor Feeds", key: "accountsLimit" },
  { label: "Accounting Basis", key: "accountingBasis" },
  { label: "Advisory & Support", key: "supportLevel" },
  { label: "Cash Flow Forecasting", key: "forecasting" },
  { label: "3-Statement Financial Modeling", key: "financialModeling" },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [hoveredPlanId, setHoveredPlanId] = useState<PlanId | null>(null);

  return (
    <section id="pricing" className="relative py-20 sm:py-28 bg-white border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-forest">
            <span>Simple Subscription Pricing • $200 to $600/mo</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Predictable monthly books. Zero hourly billing.
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Start at{" "}
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              $200/mo
            </span>{" "}
            for clean monthly reconciliation, or choose{" "}
            <span className="font-mono font-semibold text-forest tabular-nums">
              $600/mo
            </span>{" "}
            for full cash flow forecasting and financial modeling.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-14 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isDimmed={hoveredPlanId !== null && hoveredPlanId !== plan.id}
              onHoverStart={() => setHoveredPlanId(plan.id)}
              onHoverEnd={() => setHoveredPlanId(null)}
              onSelect={() => onSelectPlan(plan.id)}
            />
          ))}
        </div>

        {/* Feature Comparison Matrix */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-alabaster">
          <div className="border-b border-slate-200 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Side-by-Side Plan Comparison
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Month-to-month subscriptions • Switch tiers anytime
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3.5">Capability</th>
                  {SUBSCRIPTION_PLANS.map((p) => (
                    <th key={p.id} className="px-6 py-3.5">
                      <span className="text-slate-900">{p.name}</span>{" "}
                      <span className="font-mono text-forest tabular-nums">
                        (${p.price})
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.key}
                    className="transition-colors hover:bg-emerald-50/50"
                  >
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {row.label}
                    </td>
                    {SUBSCRIPTION_PLANS.map((plan) => {
                      const val = plan.deliverables[row.key];
                      const isHighlight =
                        plan.isTopTier &&
                        (row.key === "forecasting" ||
                          row.key === "financialModeling");
                      return (
                        <td
                          key={plan.id}
                          className={`px-6 py-4 ${
                            isHighlight
                              ? "font-semibold text-forest"
                              : val === "—"
                                ? "text-slate-400"
                                : "text-slate-600"
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
