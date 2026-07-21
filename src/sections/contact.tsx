"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { SplitWords } from "@/components/animations/split-text";
import { FloatingInput } from "@/components/ui/floating-input";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { brand } from "@/lib/data";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="relative bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-center gap-4 lg:mb-24">
          <span className="h-px w-12 bg-ink/30" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-ink/50">
            Get In Touch
          </span>
        </div>

        <SplitWords
          text="Let's build your next landmark."
          className="block max-w-4xl font-heading text-5xl font-light leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
        />

        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            {submitted ? (
              <Reveal>
                <p className="font-heading text-3xl font-light italic text-ink">
                  Thank you. Our team will be in touch shortly.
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
                className="flex flex-col gap-10"
              >
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                  <FloatingInput label="Full Name" required />
                  <FloatingInput label="Phone Number" type="tel" required />
                </div>
                <FloatingInput label="Email Address" type="email" required />
                <FloatingInput label="Tell us about your enquiry" as="textarea" />
                <div>
                  <MagneticButton type="submit" cursorLabel="Open">
                    Submit Enquiry
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </div>

          <div className="flex flex-col gap-12 lg:col-span-5 lg:pl-8">
            <Reveal>
              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-ink/40">Call</p>
                <a href={`tel:${brand.phone.replace(/\s|-/g, "")}`} className="font-heading text-2xl text-ink">
                  {brand.phone}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-ink/40">Email</p>
                <a href={`mailto:${brand.email}`} className="font-heading text-2xl text-ink">
                  {brand.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-ink/40">Visit</p>
                <p className="font-heading text-2xl text-ink">{brand.location}</p>
              </div>
            </Reveal>

            <Reveal delay={0.3} className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-sm grayscale transition-all duration-700 hover:grayscale-0">
              <iframe
                title="SVG Realty — Greater Noida"
                src="https://www.google.com/maps?q=Greater+Noida,+Uttar+Pradesh,+India&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
