"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { resetScroll } from "@/components/providers/smooth-scroll-provider";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    resetScroll();
    if (typeof window.scrollTo === "function") window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <motion.div
        key={`${pathname}-curtain`}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="pointer-events-none fixed inset-0 z-[200] bg-ink"
        aria-hidden
      />
      <motion.div
        key={pathname}
        initial={{ opacity: 0, filter: "blur(6px)", scale: 1.01 }}
        animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
