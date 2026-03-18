"use client";

import FadeUp from "@/components/ui/FadeUp";
import Counter from "@/components/ui/Counter";
import { stats } from "@/lib/constants";

export default function StatsBar() {
  return (
    <section className="border-y border-brand-rule bg-white py-12 lg:py-14 px-6">
      <div className="max-w-container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.1}>
            <div className="font-serif text-3xl lg:text-[40px] font-bold text-brand-dark">
              <Counter end={s.end} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <div className="text-sm text-brand-brown-light mt-1.5">{s.label}</div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
