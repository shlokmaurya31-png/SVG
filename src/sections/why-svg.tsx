"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplitWords } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { values } from "@/lib/data";

export function WhySvg() {
  return (
    <section id="why-svg" className="relative bg-paper">
      <div className="px-6 pb-4 pt-28 lg:px-12 lg:pt-40">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-ink/30" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-ink/50">
            Why SVG
          </span>
        </div>
      </div>
      {values.map((value, i) => (
        <ValuePanel key={value.id} value={value} index={i} />
      ))}
    </section>
  );
}

function ValuePanel({
  value,
  index,
}: {
  value: (typeof values)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="relative flex h-[90vh] min-h-[560px] w-full items-center overflow-hidden"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={value.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
      </motion.div>

      <motion.div
        style={{ y }}
        className={`relative z-10 flex w-full px-6 lg:px-12 ${
          isEven ? "justify-start" : "justify-end"
        }`}
      >
        <div className="max-w-xl">
          <span className="font-heading text-sm text-bronze">0{index + 1}</span>
          <SplitWords
            text={value.title}
            className="mt-4 block font-heading text-6xl font-light leading-none text-paper sm:text-7xl lg:text-8xl"
          />
          <Reveal delay={0.3} className="mt-8 max-w-md">
            <p className="text-base leading-relaxed text-paper/75 lg:text-lg">{value.body}</p>
          </Reveal>
        </div>
      </motion.div>
    </div>
  );
}
