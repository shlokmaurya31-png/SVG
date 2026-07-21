"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { openings, departments } from "@/data/careers";

export function Openings({ onApply }: { onApply: (title: string) => void }) {
  const [department, setDepartment] = useState<(typeof departments)[number]>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(
    () => (department === "All" ? openings : openings.filter((o) => o.department === department)),
    [department]
  );

  return (
    <section id="openings" className="bg-paper px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionLabel>Open Positions</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {departments.map((d) => (
              <button
                key={d}
                onClick={() => setDepartment(d)}
                className={`rounded-full border px-4 py-1.5 text-[12px] uppercase tracking-[0.1em] transition-colors ${
                  department === d
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 text-ink/60 hover:border-ink/50 hover:text-ink"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="flex flex-col divide-y divide-ink/10 border-t border-ink/10">
          <AnimatePresence mode="popLayout">
            {filtered.map((job) => (
              <motion.div
                key={job.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CursorTarget label="View">
                  <button
                    onClick={() => setExpanded(expanded === job.slug ? null : job.slug)}
                    className="flex w-full flex-col items-start justify-between gap-3 py-7 text-left sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-heading text-2xl font-light text-ink">{job.title}</h3>
                      <p className="mt-1 text-sm text-ink/50">
                        {job.department} &middot; {job.location} &middot; {job.type}
                      </p>
                    </div>
                    <ArrowUpRight
                      className={`size-5 shrink-0 text-ink/40 transition-transform duration-300 ${
                        expanded === job.slug ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </CursorTarget>

                <AnimatePresence>
                  {expanded === job.slug && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="max-w-xl pb-8">
                        <p className="text-base leading-relaxed text-ink/60">{job.summary}</p>
                        <button
                          onClick={() => onApply(job.title)}
                          className="mt-5 text-sm font-medium uppercase tracking-[0.1em] text-bronze hover:underline"
                        >
                          Apply for this role
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-16 text-center font-heading text-xl font-light text-ink/40">
            No open roles in this department right now.
          </p>
        )}
      </div>
    </section>
  );
}
