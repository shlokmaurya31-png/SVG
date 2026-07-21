"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { whyChoose } from "@/data/about";

export function WhyChoose() {
  return (
    <section className="bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-end justify-between gap-8 lg:mb-24">
          <div>
            <SectionLabel>Why Choose SVG</SectionLabel>
            <Reveal delay={0.1}>
              <h2 className="mt-6 max-w-2xl font-heading text-4xl font-light leading-tight text-ink sm:text-5xl">
                Trust isn&rsquo;t claimed. It&rsquo;s demonstrated, address by address.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
          {whyChoose.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="border-t border-ink/10 pt-6">
                <h3 className="font-heading text-2xl font-light text-ink">{item.title}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink/60">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
