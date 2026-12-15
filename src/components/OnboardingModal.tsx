"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { PlanId, SUBSCRIPTION_PLANS } from "@/data/ledgeryak";

interface OnboardingModalProps {
  isOpen: boolean;
  selectedPlan: PlanId;
  onChangePlan: (planId: PlanId) => void;
  onClose: () => void;
}

export function OnboardingModal({
  isOpen,
  selectedPlan,
  onChangePlan,
  onClose,
}: OnboardingModalProps) {
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [monthlySpend, setMonthlySpend] = useState("$10K–$50K/mo");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const activePlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan) ??
    SUBSCRIPTION_PLANS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="onboarding-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-navy-deep/65 backdrop-blur-xs"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 bg-alabaster px-6 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Ledgeryak Onboarding
                </p>
                <h3
                  id="onboarding-modal-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Start Your Monthly Subscription
                </h3>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-forest">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h4 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  Welcome to Ledgeryak!
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We&apos;ve reserved the{" "}
                  <strong className="text-slate-900">
                    {activePlan.name} (${activePlan.price}/mo)
                  </strong>{" "}
                  plan for{" "}
                  <strong className="text-slate-900">
                    {companyName || "your business"}
                  </strong>
                  . Check <strong className="text-slate-900">{email}</strong>{" "}
                  for your secure bank-connect link and kickoff calendar.
                </p>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 inline-flex items-center justify-center rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-forest-dark cursor-pointer"
                >
                  Back to Ledgeryak
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 p-6">
                {/* Tier selector pills */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Select Subscription Tier
                  </label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {SUBSCRIPTION_PLANS.map((plan) => {
                      const active = plan.id === selectedPlan;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => onChangePlan(plan.id)}
                          className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                            active
                              ? "border-forest bg-emerald-50/80 ring-1 ring-forest"
                              : "border-slate-200 bg-white hover:border-emerald-300"
                          }`}
                        >
                          <p className="text-xs font-bold text-slate-900">
                            {plan.name}
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-bold text-forest tabular-nums">
                            ${plan.price}/mo
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  {activePlan.isTopTier && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      Includes 12-month Cash Flow Forecasting &amp; 3-Statement
                      Financial Modeling
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="company-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Company Name
                  </label>
                  <input
                    id="company-name"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Acme Labs Inc."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-forest focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="work-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Work Email
                  </label>
                  <input
                    id="work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@acmelabs.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-forest focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="monthly-spend"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Estimated Monthly Operating Expenses
                  </label>
                  <select
                    id="monthly-spend"
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-forest focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="Under $10K/mo">Under $10K/mo</option>
                    <option value="$10K–$50K/mo">$10K–$50K/mo</option>
                    <option value="$50K–$150K/mo">$50K–$150K/mo</option>
                    <option value="$150K+/mo">$150K+/mo</option>
                  </select>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  className="btn-sheen group flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest/20 hover:bg-forest-dark cursor-pointer"
                >
                  <span>
                    Continue with {activePlan.name} (${activePlan.price}/mo)
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
