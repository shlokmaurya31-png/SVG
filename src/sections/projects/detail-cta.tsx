"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SplitWords } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { FloatingInput } from "@/components/ui/floating-input";
import type { ProjectDetail } from "@/types/content";

export function DetailCta({ project }: { project: ProjectDetail }) {
  const [mode, setMode] = useState<null | "brochure" | "visit">(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-ink px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SplitWords
          text={`Enquire about ${project.name}.`}
          className="block max-w-3xl font-heading text-4xl font-light leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-6xl"
        />

        <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton
            onClick={() => {
              setMode("brochure");
              setSubmitted(false);
            }}
            cursorLabel="Open"
          >
            Request Brochure
          </MagneticButton>
          <MagneticButton
            variant="outline"
            onClick={() => {
              setMode("visit");
              setSubmitted(false);
            }}
            cursorLabel="Open"
          >
            Book Site Visit
          </MagneticButton>
        </Reveal>

        <AnimatePresence mode="wait">
          {mode && (
            <motion.div
              key={mode + (submitted ? "-done" : "")}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-12 max-w-xl border-t border-paper/10 pt-10">
                {submitted ? (
                  <p className="font-heading text-2xl font-light italic text-paper">
                    {mode === "brochure"
                      ? "Thank you — the brochure will be emailed to you shortly."
                      : "Thank you — our team will confirm your site visit shortly."}
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="flex flex-col gap-8"
                  >
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <FloatingInput label="Full Name" light required />
                      <FloatingInput label="Phone Number" type="tel" light required />
                    </div>
                    <FloatingInput label="Email Address" type="email" light required />
                    <div>
                      <MagneticButton type="submit" cursorLabel="Open">
                        {mode === "brochure" ? "Send Brochure" : "Confirm Visit"}
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
