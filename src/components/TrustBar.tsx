"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { INTEGRATIONS } from "@/data/ledgeryak";

const SLA_METRICS = [
  { value: "$200–$600", label: "Flat monthly subscription range" },
  { value: "7th–15th", label: "Guaranteed monthly close window" },
  { value: "99.9%", label: "Ledger reconciliation accuracy" },
  { value: "12-Mo", label: "Rolling forecast on $600/mo tier" },
];

export function TrustBar() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-y border-slate-200/80 bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Metrics row */}
        <div className="grid grid-cols-2 gap-6 pb-8 border-b border-slate-100 md:grid-cols-4">
          {SLA_METRICS.map((metric) => (
            <motion.div
              key={metric.label}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl p-2 transition-colors hover:bg-alabaster"
            >
              <p className="font-mono text-2xl font-bold text-forest tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Integrations strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Syncs seamlessly with your stack
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {INTEGRATIONS.map((item) => (
              <motion.div
                key={item.name}
                whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center gap-2 rounded-lg border border-slate-200/90 bg-alabaster px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all hover:border-emerald-400 hover:bg-white hover:text-forest hover:shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-slate-300 transition-colors group-hover:bg-emerald-500" />
                <span>{item.name}</span>
                <span className="hidden text-[10px] font-medium text-slate-400 group-hover:text-emerald-700 sm:inline">
                  • {item.category}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
