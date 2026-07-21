"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { processSteps } from "@/data/process";
import { cn } from "@/lib/utils";

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-8">
          <div className="relative hidden lg:col-span-1 lg:block">
            <div className="sticky top-32 h-[calc(100vh-10rem)] w-px bg-ink/10">
              <motion.div style={{ height: lineHeight }} className="w-px bg-bronze" />
            </div>
          </div>

          <div className="flex flex-col gap-24 lg:col-span-11 lg:gap-32">
            {processSteps.map((step, i) => (
              <ProcessStep key={step.index} step={step} isLast={i === processSteps.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  isLast,
}: {
  step: (typeof processSteps)[number];
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: false });

  return (
    <div ref={ref} className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[auto_1fr] lg:gap-16">
      <motion.span
        animate={{
          opacity: inView ? 1 : 0.25,
          scale: inView ? 1 : 0.9,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-heading text-6xl font-light text-ink sm:text-7xl lg:text-8xl"
      >
        {step.index}
      </motion.span>

      <motion.div
        animate={{ opacity: inView ? 1 : 0.4 }}
        transition={{ duration: 0.5 }}
        className={cn("max-w-2xl border-t pt-8", inView ? "border-bronze" : "border-ink/10")}
      >
        <h3 className="font-heading text-3xl font-light text-ink sm:text-4xl">{step.title}</h3>
        <p className="mt-4 font-heading text-lg italic text-ink/70">{step.summary}</p>
        <motion.p
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: inView ? "auto" : 0, opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-lg overflow-hidden text-base leading-relaxed text-ink/60"
        >
          {step.detail}
        </motion.p>
      </motion.div>

      {!isLast && <div className="h-px w-full bg-ink/5 lg:hidden" />}
    </div>
  );
}
