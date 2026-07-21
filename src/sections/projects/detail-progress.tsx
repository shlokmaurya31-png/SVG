"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";
import type { ProjectDetail } from "@/types/content";

export function DetailProgress({ project }: { project: ProjectDetail }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="bg-ink px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel light>Construction Progress</SectionLabel>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[9px] h-px bg-paper/15 lg:top-[11px]" />
          <motion.div
            style={{ width }}
            className="absolute left-0 top-[9px] h-px bg-bronze lg:top-[11px]"
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-4">
            {project.timeline.map((step) => (
              <div key={step.label} className="relative pt-8">
                <span
                  className={cn(
                    "absolute left-0 top-0 size-[9px] rounded-full lg:size-[11px]",
                    step.status === "upcoming" ? "border border-paper/30 bg-ink" : "bg-bronze"
                  )}
                />
                <p
                  className={cn(
                    "text-[11px] uppercase tracking-[0.15em]",
                    step.status === "upcoming" ? "text-paper/40" : "text-bronze"
                  )}
                >
                  {step.status === "done" ? "Complete" : step.status === "current" ? "In Progress" : "Upcoming"}
                </p>
                <h3 className="mt-2 font-heading text-xl font-light text-paper sm:text-2xl">{step.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
