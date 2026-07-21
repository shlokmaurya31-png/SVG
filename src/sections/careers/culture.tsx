"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, RevealMask } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";

export function Culture() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={ref} className="bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col justify-center lg:col-span-6">
          <SectionLabel>Life at SVG</SectionLabel>
          <Reveal delay={0.1}>
            <h2 className="mt-8 max-w-lg font-heading text-4xl font-light leading-tight text-ink sm:text-5xl">
              Small enough to know your name, big enough to change a skyline.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink/60 lg:text-lg">
              Every SVG employee works close to the ground — on-site, in the plaza, alongside the
              people delivering the promise we make at booking. We hire for judgement and hold
              onto people who earn trust the way our projects do: on time, every time.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <RevealMask className="aspect-[4/3] w-full">
            <motion.div style={{ y: imageY }} className="relative h-[115%] w-full">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop"
                alt="SVG Realty team collaborating"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </RevealMask>
        </div>
      </div>
    </section>
  );
}
