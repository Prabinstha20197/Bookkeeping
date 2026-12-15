"use client";

import React, { useState } from "react";
import { PlanId } from "@/data/ledgeryak";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { PricingSection } from "@/components/PricingSection";
import { ForecastingShowcase } from "@/components/ForecastingShowcase";
import { OnboardingTimeline } from "@/components/OnboardingTimeline";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { OnboardingModal } from "@/components/OnboardingModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("essential");

  const handleSelectPlan = (planId: PlanId) => {
    setSelectedPlan(planId);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onSelectPlan={handleSelectPlan} />

      <main className="flex-1">
        <Hero onSelectPlan={handleSelectPlan} />
        <TrustBar />
        <ServicesGrid />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <ForecastingShowcase onSelectPlan={handleSelectPlan} />
        <OnboardingTimeline />
        <FAQSection />
      </main>

      <Footer onSelectPlan={handleSelectPlan} />

      <OnboardingModal
        isOpen={modalOpen}
        selectedPlan={selectedPlan}
        onChangePlan={setSelectedPlan}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
