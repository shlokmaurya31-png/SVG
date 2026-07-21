"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, RevealMask } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { story } from "@/data/about";

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section ref={ref} className="bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 lg:mb-24">
          <SectionLabel>{story.eyebrow}</SectionLabel>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <RevealMask className="aspect-[4/5] w-full">
              <motion.div style={{ y: imageY }} className="relative h-[115%] w-full">
                <Image
                  src={story.image}
                  alt="SVG Realty architectural facade detail"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </RevealMask>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:pl-8">
            {story.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p
                  className={
                    i === 0
                      ? "font-heading text-2xl font-light leading-relaxed text-ink sm:text-3xl"
                      : "max-w-2xl text-base leading-relaxed text-ink/60 lg:text-lg"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
