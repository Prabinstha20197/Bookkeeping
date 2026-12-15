"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { PlanId } from "@/data/ledgeryak";

interface FooterProps {
  onSelectPlan: (planId: PlanId) => void;
}

export function Footer({ onSelectPlan }: FooterProps) {
  return (
    <footer className="bg-navy-deep text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-mint-glow">
                <span className="font-display text-sm font-bold">L</span>
              </div>
              <span className="font-display text-lg font-bold text-white">
                Ledgeryak
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Subscription-based bookkeeping, cash flow forecasting, and
              3-statement financial modeling—priced cleanly from $200 to
              $600/mo.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-mint-glow" />
              <span>256-bit TLS &amp; read-only bank feed permissions</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Subscriptions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPlan("essential")}
                  className="transition-colors hover:text-mint-glow cursor-pointer"
                >
                  Essential — $200/mo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPlan("growth")}
                  className="transition-colors hover:text-mint-glow cursor-pointer"
                >
                  Growth — $400/mo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPlan("advisory")}
                  className="transition-colors hover:text-mint-glow cursor-pointer"
                >
                  Advisory Pro — $600/mo
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-mint-glow"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="transition-colors hover:text-mint-glow"
                >
                  Pricing Matrix
                </a>
              </li>
              <li>
                <a
                  href="#forecasting"
                  className="transition-colors hover:text-mint-glow"
                >
                  Forecasting &amp; Modeling
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-mint-glow">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ledgeryak Inc. All rights reserved.</p>
          <p>Flat-rate plans capped at $600/mo • Zero hidden fees</p>
        </div>
      </div>
    </footer>
  );
}
