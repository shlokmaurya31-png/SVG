"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { partners } from "@/data/about";

export function Partners() {
  return (
    <section className="bg-ink px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14">
          <SectionLabel light>Approvals &amp; Affiliations</SectionLabel>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner, i) => (
            <Reveal key={partner} delay={i * 0.06}>
              <p className="border-t border-paper/10 pt-5 font-heading text-lg font-light text-paper/70">
                {partner}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
