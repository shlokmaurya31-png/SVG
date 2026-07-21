"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { ProjectCard } from "@/components/shared/project-card";
import { projectDetails } from "@/data/projects";
import type { ProjectStatus, ProjectType } from "@/types/content";

const TYPES: (ProjectType | "All")[] = ["All", "Commercial", "Residential", "Mixed-Use", "Industrial", "Retail"];
const STATUSES: (ProjectStatus | "All")[] = ["All", "Delivered", "Under Construction"];

export function ProjectsExplorer() {
  const searchParams = useSearchParams();
  const presetType = searchParams.get("type") as ProjectType | null;

  const [type, setType] = useState<ProjectType | "All">(
    presetType && TYPES.includes(presetType) ? presetType : "All"
  );
  const [status, setStatus] = useState<ProjectStatus | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projectDetails.filter((p) => {
      const matchesType = type === "All" || p.type === type;
      const matchesStatus = status === "All" || p.status === status;
      const matchesQuery =
        query.trim() === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase());
      return matchesType && matchesStatus && matchesQuery;
    });
  }, [type, status, query]);

  return (
    <section className="bg-paper px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-col gap-8 border-b border-ink/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <FilterGroup label="Type" options={TYPES} value={type} onChange={setType} />
            <FilterGroup label="Status" options={STATUSES} value={status} onChange={setStatus} />
          </div>

          <div className="flex w-full items-center gap-3 border-b border-ink/20 pb-2 transition-colors focus-within:border-ink lg:w-72">
            <Search className="size-4 text-ink/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or location"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/40"
            />
          </div>
        </div>

        <p className="mb-10 text-[12px] uppercase tracking-[0.15em] text-ink/40">
          {filtered.length} {filtered.length === 1 ? "Development" : "Developments"}
        </p>

        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-heading text-2xl font-light text-ink/50">
              No developments match those filters.
            </p>
            <button
              onClick={() => {
                setType("All");
                setStatus("All");
                setQuery("");
              }}
              className="mt-4 text-sm uppercase tracking-[0.15em] text-bronze hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-ink/35">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`rounded-full border px-4 py-1.5 text-[12px] uppercase tracking-[0.1em] transition-colors ${
              value === option
                ? "border-ink bg-ink text-paper"
                : "border-ink/20 text-ink/60 hover:border-ink/50 hover:text-ink"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
