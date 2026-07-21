"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

const noopSubscribe = () => () => {};
const getClientSnapshot = () => sessionStorage.getItem("svg-preloaded") === "1";
const getServerSnapshot = () => true;

export function Preloader() {
  const alreadyPreloaded = useSyncExternalStore(noopSubscribe, getClientSnapshot, getServerSnapshot);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const visible = !alreadyPreloaded && !done;

  useEffect(() => {
    if (alreadyPreloaded) return;
    document.body.style.overflow = "hidden";

    let raf: number;
    const start = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("svg-preloaded", "1");
        window.setTimeout(() => {
          setDone(true);
          document.body.style.overflow = "";
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [alreadyPreloaded]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-ink"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <svg width="120" height="80" viewBox="0 0 120 80" fill="none" aria-hidden>
              <motion.path
                d="M10 65 L30 15 L45 50 L60 15 L75 50 L90 15 L110 65"
                stroke="var(--paper)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
              />
            </svg>
            <p className="mt-6 font-heading text-sm uppercase tracking-[0.4em] text-paper/70">
              SVG Realty
            </p>
          </motion.div>

          <div className="absolute bottom-12 flex flex-col items-center gap-3">
            <div className="h-px w-40 overflow-hidden bg-paper/15">
              <motion.div
                className="h-full bg-bronze"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <span className="font-heading text-xs tabular-nums tracking-[0.2em] text-paper/50">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
