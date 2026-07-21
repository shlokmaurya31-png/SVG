"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import type { ProjectDetail } from "@/types/content";

export function DetailOverview({ project }: { project: ProjectDetail }) {
  return (
    <section className="bg-paper px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <SectionLabel>Overview</SectionLabel>
          <Reveal delay={0.1} className="mt-8">
            <p className="max-w-2xl font-heading text-2xl font-light leading-relaxed text-ink sm:text-3xl">
              {project.overview}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <SectionLabel>Specifications</SectionLabel>
          <dl className="mt-8 flex flex-col divide-y divide-ink/10 border-t border-ink/10">
            {project.specifications.map((spec, i) => (
              <Reveal key={spec.label} delay={i * 0.05}>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-[12px] uppercase tracking-[0.1em] text-ink/40">{spec.label}</dt>
                  <dd className="text-right text-sm text-ink">{spec.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
