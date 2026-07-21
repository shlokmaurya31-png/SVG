"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SplitWords } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { FloatingInput } from "@/components/ui/floating-input";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { inquiryCategories } from "@/data/offices";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState(inquiryCategories[0]);

  return (
    <section className="bg-paper px-6 pb-24 pt-32 lg:px-12 lg:pb-32 lg:pt-40">
      <div className="mx-auto max-w-[1600px]">
        <SplitWords
          text="Tell us what you're building toward."
          className="block max-w-4xl font-heading text-5xl font-light leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
        />

        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal delay={0.2} className="mb-12 flex flex-wrap gap-2">
              {inquiryCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`rounded-full border px-4 py-1.5 text-[12px] uppercase tracking-[0.1em] transition-colors ${
                    category === c
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/20 text-ink/60 hover:border-ink/50 hover:text-ink"
                  }`}
                >
                  {c}
                </button>
              ))}
            </Reveal>

            {submitted ? (
              <Reveal>
                <p className="font-heading text-3xl font-light italic text-ink">
                  Thank you. Our {category.toLowerCase()} team will be in touch shortly.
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
                className="flex max-w-2xl flex-col gap-10"
              >
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                  <FloatingInput label="Full Name" required />
                  <FloatingInput label="Phone Number" type="tel" required />
                </div>
                <FloatingInput label="Email Address" type="email" required />
                <FloatingInput label="Your Message" as="textarea" />
                <div>
                  <MagneticButton type="submit" cursorLabel="Open">
                    Send Enquiry
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
