"use client";

import FadeUp from "@/components/ui/FadeUp";
import Button from "@/components/ui/Button";
import DashboardMockup from "@/components/ui/DashboardMockup";
import AllocationOverlay from "@/components/ui/AllocationOverlay";

export default function HeroSection() {
  return (
    <section className="bg-brand-cream py-16 lg:py-20 px-6">
      <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-12 items-center">
        {/* Left column */}
        <div>
          <FadeUp>
            <h1 className="font-serif text-[52px] sm:text-[64px] lg:text-[72px] font-black leading-[1.02] text-brand-dark tracking-tight">
              Belong to
              <br />
              your city.
            </h1>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p className="text-[17px] leading-relaxed text-brand-dark mt-6 max-w-[380px]">
              Support vetted local nonprofits, track neighborhood impact, and keep
              tax-ready records – all in one membership.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-wrap gap-3.5 mt-8">
              <Button variant="green">Get started</Button>
              <Button variant="outline">View demo</Button>
            </div>
          </FadeUp>

          <FadeUp delay={0.4}>
            <p className="text-[14px] text-brand-brown-light mt-5">
              <strong className="text-brand-dark">Launching in Boston.</strong> Join the
              founding member waitlist.
            </p>
          </FadeUp>
        </div>

        {/* Right column: Dashboard + Floating Overlay */}
        <FadeUp delay={0.2}>
          <div className="relative animate-float hidden lg:block">
            <DashboardMockup variant="hero" />
            <div className="absolute -bottom-8 -right-5 z-10">
              <AllocationOverlay />
            </div>
          </div>
          {/* Simplified mobile version */}
          <div className="lg:hidden">
            <DashboardMockup variant="hero" />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
