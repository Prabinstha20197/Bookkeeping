"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  FileSpreadsheet,
  Landmark,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { CORE_SERVICES, ServiceItem } from "@/data/ledgeryak";

const ICON_MAP: Record<ServiceItem["iconName"], React.ElementType> = {
  Layers,
  Landmark,
  FileSpreadsheet,
  ShieldCheck,
  TrendingUp,
  Calculator,
};

export function ServicesGrid() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            What Ledgeryak Delivers
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            From daily transaction hygiene to board-ready financial models.
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Every tier builds on rock-solid monthly reconciliation. Upgrade to{" "}
            <span className="font-mono font-semibold text-forest">$600/mo</span>{" "}
            when you are ready for forward-looking forecasts and scenario models.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className={`group relative overflow-hidden rounded-2xl border p-6 transition-shadow duration-300 ${
                  service.isProFeature
                    ? "border-emerald-200 bg-gradient-to-b from-emerald-50/70 to-white hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-900/10"
                    : "border-slate-200/90 bg-white hover:border-emerald-400/80 hover:shadow-xl hover:shadow-slate-900/8"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                      service.isProFeature
                        ? "bg-forest text-mint-glow shadow-sm"
                        : "bg-emerald-50 text-forest group-hover:bg-forest group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      service.isProFeature
                        ? "bg-forest text-white"
                        : "bg-slate-100 text-slate-600 group-hover:bg-emerald-50 group-hover:text-emerald-800"
                    }`}
                  >
                    {service.tierBadge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                <a
                  href={service.isProFeature ? "#forecasting" : "#pricing"}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-forest opacity-80 transition-all duration-200 group-hover:opacity-100 group-hover:text-emerald-700"
                >
                  <span>
                    {service.isProFeature
                      ? "See forecasting model"
                      : "Compare in plans"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                {/* Bottom accent bar expanding on hover without layout shift */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-forest to-emerald-400 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
