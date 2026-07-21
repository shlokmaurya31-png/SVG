"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplitWords } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { featuredProject } from "@/lib/data";

export function FeaturedProject() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.12]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.75, 0.35, 0.75]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
    >
      <CursorTarget label="Explore" className="absolute inset-0">
        <motion.div style={{ scale }} className="relative h-full w-full">
          <Image
            src={featuredProject.image}
            alt={`${featuredProject.name} — ${featuredProject.description}`}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0 bg-ink"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        </motion.div>
      </CursorTarget>

      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between px-6 py-16 lg:px-12 lg:py-20">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-paper/40" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-paper/60">
            Featured Development
          </span>
        </div>

        <div className="pointer-events-auto flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SplitWords
              text={featuredProject.name}
              className="font-heading text-5xl font-light leading-[0.95] tracking-tight text-paper sm:text-7xl lg:text-8xl"
            />
            <Reveal delay={0.4} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-paper/60">
              <span>{featuredProject.location}</span>
              <span className="h-1 w-1 rounded-full bg-paper/40" />
              <span>{featuredProject.type}</span>
              <span className="h-1 w-1 rounded-full bg-paper/40" />
              <span>{featuredProject.area}</span>
            </Reveal>
            <Reveal delay={0.5} className="mt-6 max-w-md text-base leading-relaxed text-paper/75">
              {featuredProject.description}
            </Reveal>
          </div>

          <Reveal delay={0.6}>
            <MagneticButton href="#gallery" cursorLabel="View">
              Explore Project
            </MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
