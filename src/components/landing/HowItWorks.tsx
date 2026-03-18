"use client";

import FadeUp from "@/components/ui/FadeUp";
import DashboardMockup from "@/components/ui/DashboardMockup";
import { steps } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section className="bg-brand-cream py-[var(--section-pad)] px-6">
      <div className="max-w-container mx-auto">
        <FadeUp>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] text-brand-dark max-w-[620px]">
            Set one monthly plan. Clear local impact.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p className="text-base text-brand-brown-light mt-3 max-w-[500px]">
            Answer a few questions to see which places and programs fit your
            priorities.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16 mt-14 items-center">
          {/* Steps */}
          <div>
            {steps.map((step, i) => (
              <FadeUp key={step.n} delay={0.1 + i * 0.12}>
                <div className="mb-9">
                  <div className="flex gap-2 items-baseline">
                    <span className="font-serif text-[22px] font-bold text-brand-dark">
                      {step.n}.
                    </span>
                    <h3 className="font-sans text-[19px] font-bold text-brand-dark">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-[15px] text-brand-brown-light mt-1.5 leading-relaxed pl-7">
                    {step.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Dashboard variant */}
          <FadeUp delay={0.2}>
            <DashboardMockup variant="steps" />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
