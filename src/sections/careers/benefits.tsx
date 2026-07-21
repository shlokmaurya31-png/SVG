"use client";

import { motion } from "framer-motion";
import { Stagger, staggerItem } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { benefits } from "@/data/careers";

export function Benefits() {
  return (
    <section className="bg-ink px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel light>Benefits</SectionLabel>
        <Stagger className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <motion.div key={benefit.title} variants={staggerItem} className="border-t border-paper/15 pt-6">
              <h3 className="font-heading text-xl font-light text-paper">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/60">{benefit.body}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
