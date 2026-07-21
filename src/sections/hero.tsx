"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplitLines } from "@/components/animations/split-text";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { brand } from "@/lib/data";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.3]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.5, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink">
      <motion.div style={{ scale: imageScale, opacity: imageOpacity }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
          alt="SVG Realty landmark architecture at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col justify-between px-6 pb-14 pt-32 lg:px-12 lg:pb-16"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] font-medium uppercase tracking-[0.3em] text-paper/60"
        >
          {brand.location}
        </motion.p>

        <div>
          <SplitLines
            lines={["SVG REALTY"]}
            className="mb-6"
            lineClassName="font-heading text-[15vw] font-light leading-[0.92] tracking-tight text-paper sm:text-[13vw] lg:text-[9vw]"
            delay={0.3}
            animateOnMount
          />

          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SplitLines
              lines={[brand.headline]}
              lineClassName="max-w-xl font-heading text-2xl font-light italic leading-tight text-paper/90 sm:text-3xl lg:text-4xl"
              delay={0.7}
              animateOnMount
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#gallery" cursorLabel="Explore">
                Explore Projects
              </MagneticButton>
              <MagneticButton href="#contact" variant="outline" cursorLabel="Open">
                Book Consultation
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-paper/50">Scroll</span>
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-px bg-paper/40"
        />
      </motion.div>
    </section>
  );
}
