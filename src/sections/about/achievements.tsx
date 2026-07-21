"use client";

import { Reveal } from "@/components/animations/reveal";
import { Counter } from "@/components/animations/counter";
import { SectionLabel } from "@/components/ui/section-label";
import { achievements } from "@/data/about";

export function Achievements() {
  return (
    <section className="bg-ink px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 lg:mb-24">
          <SectionLabel light>Achievements</SectionLabel>
        </div>
        <div className="grid grid-cols-2 gap-y-14 lg:grid-cols-4">
          {achievements.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="flex flex-col gap-3">
                <div className="font-heading text-5xl font-light text-paper sm:text-6xl lg:text-7xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="max-w-[16ch] text-[12px] uppercase tracking-[0.1em] text-paper/50">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
