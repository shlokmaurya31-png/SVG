"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, RevealMask } from "@/components/animations/reveal";
import { SplitWords } from "@/components/animations/split-text";
import { Counter } from "@/components/animations/counter";
import { stats, brand } from "@/lib/data";

export function WhoWeAre() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={ref} className="relative bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-center gap-4 lg:mb-24">
          <span className="h-px w-12 bg-ink/30" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-ink/50">
            Who We Are
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SplitWords
              text="A legacy of trust, built one landmark at a time across Greater Noida."
              className="font-heading text-4xl font-light leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            />

            <Reveal delay={0.3} className="mt-10 max-w-lg">
              <p className="text-base leading-relaxed text-ink/60 lg:text-lg">
                {brand.fullName} develops with a simple discipline: quality craftsmanship,
                honest communication, and schedules we honor without exception. From
                commercial plazas to residential communities, every SVG address carries
                the same promise — <span className="italic text-ink">{brand.motto}</span>
              </p>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <RevealMask className="aspect-[4/5] w-full">
              <motion.div style={{ y: imageY }} className="relative h-[115%] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop"
                  alt="SVG Realty architectural facade detail"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </RevealMask>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-y-14 border-t border-ink/10 pt-14 lg:mt-32 lg:grid-cols-4 lg:pt-16">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="flex flex-col gap-3">
                <div className="font-heading text-4xl font-light text-ink sm:text-5xl lg:text-6xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="max-w-[14ch] text-[12px] uppercase tracking-[0.1em] text-ink/50">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
