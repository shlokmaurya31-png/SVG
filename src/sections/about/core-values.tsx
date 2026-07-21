"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { coreValues } from "@/data/about";

export function CoreValues() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 lg:mb-24">
          <SectionLabel>What We Stand On</SectionLabel>
        </div>

        <div className="grid grid-cols-1 divide-y divide-ink/10 border-t border-ink/10 lg:grid-cols-1">
          {coreValues.map((value, i) => (
            <Reveal key={value.id} delay={i * 0.06}>
              <div
                onMouseEnter={() => setHovered(value.id)}
                onMouseLeave={() => setHovered(null)}
                className="group grid grid-cols-1 items-center gap-4 py-8 transition-colors lg:grid-cols-12 lg:gap-8 lg:py-10"
              >
                <span className="font-heading text-sm text-ink/30 lg:col-span-1">0{i + 1}</span>
                <h3 className="font-heading text-3xl font-light text-ink transition-colors group-hover:text-bronze sm:text-4xl lg:col-span-4">
                  {value.title}
                </h3>
                <div className="relative overflow-hidden lg:col-span-7">
                  <motion.p
                    animate={{ opacity: hovered === value.id ? 1 : 0.55 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-xl text-base leading-relaxed text-ink/60 lg:text-lg"
                  >
                    {value.body}
                  </motion.p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
