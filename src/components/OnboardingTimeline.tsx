"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ONBOARDING_STEPS } from "@/data/ledgeryak";

export function OnboardingTimeline() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="onboarding" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            Zero-Friction Setup
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Live in three straightforward steps.
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Connect your accounts once and let Ledgeryak handle the monthly
            close—from day-one categorization to board-ready forecasts.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {ONBOARDING_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="group relative rounded-2xl border border-slate-200/90 bg-white p-7 transition-shadow duration-300 hover:border-emerald-400 hover:shadow-xl hover:shadow-slate-900/8"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 font-mono text-base font-bold text-forest transition-colors duration-200 group-hover:bg-forest group-hover:text-white">
                  {item.step}
                </span>
                <span className="rounded-full bg-alabaster px-3 py-1 text-xs font-semibold text-slate-600 border border-slate-200">
                  {item.duration}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
