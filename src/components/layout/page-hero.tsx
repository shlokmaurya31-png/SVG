"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SplitLines } from "@/components/animations/split-text";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  height = "large",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  height?: "large" | "compact";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.25]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      ref={ref}
      className={`relative w-full overflow-hidden bg-ink ${
        height === "large" ? "h-[85svh] min-h-[560px]" : "h-[60svh] min-h-[440px]"
      }`}
    >
      <motion.div style={{ scale, opacity }} className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink" />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 pt-32 lg:px-12 lg:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.3em] text-paper/60"
        >
          <span className="h-px w-10 bg-paper/40" />
          {eyebrow}
        </motion.p>

        <SplitLines
          lines={[title]}
          lineClassName="max-w-4xl font-heading text-5xl font-light leading-[1.02] tracking-tight text-paper sm:text-6xl lg:text-7xl"
          delay={0.3}
          animateOnMount
        />

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-paper/70 lg:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
