"use client";

import { Reveal, staggerItem, Stagger } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ProjectDetail } from "@/types/content";

export function DetailAmenities({ project }: { project: ProjectDetail }) {
  return (
    <section className="bg-paper px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionLabel>Amenities</SectionLabel>
          <Stagger className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.amenities.map((amenity) => (
              <motion.div
                key={amenity}
                variants={staggerItem}
                className="flex items-center gap-3 border-b border-ink/10 py-3"
              >
                <Check className="size-4 shrink-0 text-bronze" />
                <span className="text-sm text-ink/70">{amenity}</span>
              </motion.div>
            ))}
          </Stagger>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel>Floor Plans</SectionLabel>
          <div className="mt-8 flex flex-col divide-y divide-ink/10 border-t border-ink/10">
            {project.floorPlans.map((plan, i) => (
              <Reveal key={plan.label} delay={i * 0.06}>
                <div className="flex items-center justify-between py-6">
                  <div>
                    <h3 className="font-heading text-xl font-light text-ink">{plan.label}</h3>
                    <p className="mt-1 text-sm text-ink/50">{plan.area}</p>
                  </div>
                  {plan.units && (
                    <span className="text-[11px] uppercase tracking-[0.15em] text-bronze">{plan.units}</span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
