"use client";

import FadeUp from "@/components/ui/FadeUp";
import Button from "@/components/ui/Button";

export default function Testimonial() {
  return (
    <section
      className="py-[var(--section-pad)] px-6"
      style={{ background: "var(--color-cream-dark)" }}
    >
      <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: CTA */}
        <div>
          <FadeUp>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] text-brand-dark">
              Support your city{" "}
              <em className="italic font-normal">without the spreadsheet.</em>
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="text-base text-brand-brown-light mt-4 leading-relaxed max-w-[420px]">
              Set a monthly plan, connect with local organizations, and export
              tax-ready reports – all without the admin hassle.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="mt-8">
              <Button variant="green">Take the 2-minute survey</Button>
            </div>
          </FadeUp>
        </div>

        {/* Right: Testimonial */}
        <FadeUp delay={0.15}>
          <div className="flex items-start gap-5">
            <blockquote className="font-serif text-[17px] italic leading-[1.7] text-brand-dark flex-1 relative pt-5">
              <span
                className="absolute top-[-8px] left-[-4px] text-[48px] leading-none"
                style={{ color: "var(--color-brown)" }}
              >
                &ldquo;
              </span>
              <span className="pl-5">
                Trellic makes it so easy to support local nonprofits I care
                about. With one monthly donation, I can stay consistent in giving
                back to my community.
              </span>
            </blockquote>

            <div className="flex-shrink-0 text-center">
              <div
                className="w-[90px] h-[90px] rounded-full flex items-center justify-center shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #C8BFA8, #A09882)",
                }}
              >
                <span className="text-[32px] text-white font-serif font-bold">
                  P
                </span>
              </div>
              <div className="text-[12px] text-brand-brown-light mt-2 italic">
                — Paul C., Trellic Member
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
