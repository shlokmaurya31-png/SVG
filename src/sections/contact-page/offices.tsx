"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { offices, businessHours } from "@/data/offices";

export function Offices() {
  return (
    <section className="bg-ink px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel light>Our Offices</SectionLabel>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-12">
          {offices.map((office, i) => (
            <Reveal key={office.label} delay={i * 0.1} className="lg:col-span-4">
              <div className="border-t border-paper/15 pt-6">
                <h3 className="font-heading text-2xl font-light text-paper">{office.label}</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">{office.address}</p>
                <a href={`tel:${office.phone.replace(/\s|-/g, "")}`} className="mt-4 block text-sm text-paper/80 hover:text-paper">
                  {office.phone}
                </a>
                <a href={`mailto:${office.email}`} className="mt-1 block text-sm text-paper/80 hover:text-paper">
                  {office.email}
                </a>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="lg:col-span-4">
            <div className="border-t border-paper/15 pt-6">
              <h3 className="font-heading text-2xl font-light text-paper">Business Hours</h3>
              <dl className="mt-4 flex flex-col gap-2">
                {businessHours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between gap-4 text-sm">
                    <dt className="text-paper/60">{h.day}</dt>
                    <dd className="text-paper/80">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
