"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { MapPin } from "lucide-react";
import type { ProjectDetail } from "@/types/content";

export function DetailLocation({ project }: { project: ProjectDetail }) {
  return (
    <section className="bg-paper px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionLabel>Location &amp; Access</SectionLabel>
          <Reveal delay={0.1}>
            <h3 className="mt-8 flex items-center gap-2 font-heading text-2xl font-light text-ink">
              <MapPin className="size-5 text-bronze" />
              {project.location}
            </h3>
          </Reveal>

          <div className="mt-8 flex flex-col divide-y divide-ink/10 border-t border-ink/10">
            {project.nearby.map((item, i) => (
              <Reveal key={item.label} delay={0.1 + i * 0.05}>
                <div className="flex items-center justify-between py-4">
                  <span className="text-sm text-ink/70">{item.label}</span>
                  <span className="text-sm text-ink/40">{item.distance}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2} className="overflow-hidden rounded-sm lg:col-span-6 lg:col-start-7">
          <iframe
            title={`${project.name} location map`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(project.location + ", India")}&output=embed`}
            className="h-full min-h-[420px] w-full border-0 grayscale transition-all duration-700 hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}
