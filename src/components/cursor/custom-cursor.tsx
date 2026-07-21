"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useCursor } from "./cursor-context";

const COARSE_QUERY = "(pointer: coarse), (max-width: 1023px)";
const getServerSnapshot = () => true;

function subscribeCoarse(callback: () => void) {
  const mq = window.matchMedia(COARSE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getCoarseSnapshot() {
  return window.matchMedia(COARSE_QUERY).matches;
}

export function CustomCursor() {
  const { label } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const isCoarse = useSyncExternalStore(subscribeCoarse, getCoarseSnapshot, getServerSnapshot);
  const [isDown, setIsDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (isCoarse) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };
    const down = () => setIsDown(true);
    const up = () => setIsDown(false);
    const leave = () => setIsVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [isCoarse, isVisible, x, y]);

  if (isCoarse) return null;

  const expanded = Boolean(label);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
      style={{ x: springX, y: springY, opacity: isVisible ? 1 : 0 }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full bg-paper text-ink"
        animate={{
          width: expanded ? 88 : isDown ? 10 : 14,
          height: expanded ? 88 : isDown ? 10 : 14,
          marginLeft: expanded ? -44 : isDown ? -5 : -7,
          marginTop: expanded ? -44 : isDown ? -5 : -7,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
      >
        <AnimatePresence mode="wait">
          {expanded && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.15em]"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
