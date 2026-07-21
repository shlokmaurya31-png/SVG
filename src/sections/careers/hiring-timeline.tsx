"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { hiringTimeline } from "@/data/careers";

export function HiringTimeline() {
  return (
    <section className="bg-ink px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel light>How Hiring Works</SectionLabel>
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {hiringTimeline.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.08}>
              <div className="border-t border-paper/15 pt-6">
                <span className="font-heading text-sm text-bronze">{step.index}</span>
                <h3 className="mt-3 font-heading text-2xl font-light text-paper">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/60">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
