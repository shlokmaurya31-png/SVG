"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export function SplitLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.12,
  animateOnMount = false,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate immediately on mount instead of waiting for scroll-into-view.
   * Use for content that's already in the viewport at load (e.g. the hero) —
   * whileInView doesn't reliably fire for elements visible at mount time. */
  animateOnMount?: boolean;
}) {
  const revealProps = animateOnMount
    ? { animate: { y: "0%", opacity: 1 } }
    : { whileInView: { y: "0%", opacity: 1 }, viewport: { once: true, amount: 0.6 } };

  return (
    <div className={className}>
      {lines.map((line, i) => (
        <div key={line + i} className="overflow-hidden">
          <motion.div
            initial={{ y: "110%", opacity: 0 }}
            {...revealProps}
            transition={{
              duration: 1,
              delay: delay + i * stagger,
              ease: EASE,
            }}
            className={lineClassName}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.03,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={word + i} className="inline-block overflow-hidden">
          <motion.span
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: delay + i * stagger, ease: EASE }}
            className={`inline-block ${wordClassName ?? ""}`}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
