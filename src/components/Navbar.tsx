"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { PlanId } from "@/data/ledgeryak";

interface NavbarProps {
  onSelectPlan: (planId: PlanId) => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Forecasting", href: "#forecasting" },
  { label: "How It Works", href: "#onboarding" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onSelectPlan }: NavbarProps) {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-alabaster/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
        >
          <motion.div
            whileHover={{ rotate: -4, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-white shadow-sm shadow-forest/20"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M5 6.5C5 5.67 5.67 5 6.5 5H13.5C14.33 5 15 5.67 15 6.5V17.5C15 18.33 14.33 19 13.5 19H6.5C5.67 19 5 18.33 5 17.5V6.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M8.5 9H11.5M8.5 12H11.5M8.5 15H10.5"
                stroke="#34D399"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M15 9.5C17 9.5 19 8.2 19 6M15 14.5C17.2 14.5 19 15.8 19 18"
                stroke="#34D399"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 leading-none">
              Ledgeryak
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-700">
              Books &amp; Modeling
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setHoveredNav(null)}
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHoveredNav(item.href)}
              className="relative px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
            >
              {hoveredNav === item.href && (
                <motion.span
                  layoutId="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-emerald-500/10"
                />
              )}
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#pricing"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-forest px-3 py-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            $200–$600/mo
          </a>
          <motion.button
            type="button"
            onClick={() => onSelectPlan("essential")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-forest/15 transition-shadow hover:bg-forest-dark hover:shadow-lg hover:shadow-emerald-900/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span>Start at $200/mo</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-200/60 md:hidden cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/80 bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-emerald-50 hover:text-forest"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSelectPlan("essential");
                  }}
                  className="btn-sheen flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white cursor-pointer"
                >
                  <span>Start at $200/mo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
