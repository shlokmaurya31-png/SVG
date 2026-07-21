"use client";

import Image from "next/image";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { SplitWords } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import type { ProjectDetail } from "@/types/content";

export function DetailHero({ project }: { project: ProjectDetail }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.3]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink">
      <motion.div style={{ scale, opacity }} className="absolute inset-0">
        <Image
          src={project.heroImage}
          alt={`${project.name} — ${project.location}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink" />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-14 pt-28 lg:px-12 lg:pb-16">
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.15em] text-paper/70 hover:text-paper"
          >
            <ArrowLeft className="size-3.5" />
            All Projects
          </Link>
        </Reveal>

        <div>
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span
              className={`text-[11px] font-medium uppercase tracking-[0.2em] ${
                project.status === "Delivered" ? "text-paper/70" : "text-bronze"
              }`}
            >
              {project.status}
            </span>
            <span className="h-1 w-1 rounded-full bg-paper/40" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-paper/60">{project.type}</span>
          </div>

          <SplitWords
            text={project.name}
            className="block font-heading text-6xl font-light leading-[0.95] tracking-tight text-paper sm:text-7xl lg:text-8xl"
            delay={0.2}
          />

          <Reveal delay={0.5} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-paper/70">
            <span>{project.location}</span>
            {project.area && (
              <>
                <span className="h-1 w-1 rounded-full bg-paper/40" />
                <span>{project.area}</span>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
