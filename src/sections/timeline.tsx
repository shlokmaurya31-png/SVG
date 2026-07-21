"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { milestones } from "@/lib/data";

const BG_IMAGES = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop",
];

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="journey" ref={ref} className="relative bg-ink">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {BG_IMAGES.map((src, i) => {
          const step = 1 / milestones.length;
          const start = i * step;
          const end = start + step;
          return (
            <BackgroundLayer
              key={src}
              src={src}
              progress={scrollYProgress}
              range={[Math.max(0, start - step * 0.3), start, end, Math.min(1, end + step * 0.3)]}
            />
          );
        })}
        <div className="absolute inset-0 bg-ink/60" />

        <div className="relative z-10 flex h-full flex-col justify-center px-6 lg:px-12">
          <div className="mb-14 flex items-center gap-4">
            <span className="h-px w-12 bg-paper/30" />
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-paper/50">
              Company Journey
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-[100vh]">
        {milestones.map((m, i) => (
          <div key={m.chapter} className="flex h-screen items-center px-6 lg:px-12">
            <MilestoneCard milestone={m} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}

function BackgroundLayer({
  src,
  progress,
  range,
}: {
  src: string;
  progress: import("framer-motion").MotionValue<number>;
  range: number[];
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
    </motion.div>
  );
}

function MilestoneCard({
  milestone,
}: {
  milestone: (typeof milestones)[number];
  index: number;
}) {
  return (
    <Reveal amount={0.5} y={60} className="max-w-2xl border-l border-paper/20 pl-8 lg:pl-12">
      <span className="font-heading text-sm text-bronze">
        Chapter {milestone.chapter}
      </span>
      <h3 className="mt-4 font-heading text-4xl font-light text-paper sm:text-5xl lg:text-6xl">
        {milestone.title}
      </h3>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/70 lg:text-lg">
        {milestone.body}
      </p>
    </Reveal>
  );
}
