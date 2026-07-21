"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { SplitWords } from "@/components/animations/split-text";
import { FloatingInput } from "@/components/ui/floating-input";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function ApplicationForm({ role, id }: { role: string; id: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <section id={id} className="bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-3xl">
        <SplitWords
          text="Apply now."
          className="block font-heading text-5xl font-light tracking-tight text-ink sm:text-6xl"
        />
        <Reveal delay={0.2}>
          <p className="mt-6 text-base text-ink/50">
            {role ? (
              <>Applying for <span className="text-ink">{role}</span>.</>
            ) : (
              "Select a role above, or tell us where you'd like to contribute."
            )}
          </p>
        </Reveal>

        {submitted ? (
          <Reveal className="mt-14">
            <p className="font-heading text-2xl font-light italic text-ink">
              Application received. Our hiring team will reach out within 5 business days.
            </p>
          </Reveal>
        ) : (
          <motion.form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="mt-14 flex flex-col gap-10"
          >
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <FloatingInput label="Full Name" required />
              <FloatingInput label="Phone Number" type="tel" required />
            </div>
            <FloatingInput label="Email Address" type="email" required />
            <FloatingInput key={role} label="Role You're Applying For" defaultValue={role} />

            <div className="border-b border-ink/20 pb-3">
              <label className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-ink/50">
                Resume / CV
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                required
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                className="w-full text-sm text-ink/60 file:mr-4 file:rounded-full file:border file:border-ink/20 file:bg-transparent file:px-4 file:py-1.5 file:text-[12px] file:uppercase file:tracking-[0.1em] file:text-ink hover:file:border-ink"
              />
              {fileName && <p className="mt-2 text-xs text-ink/40">{fileName}</p>}
            </div>

            <div>
              <MagneticButton type="submit" cursorLabel="Open">
                Submit Application
              </MagneticButton>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
