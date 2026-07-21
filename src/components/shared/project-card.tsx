"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Magnetic } from "@/components/animations/magnetic";
import { CursorTarget } from "@/components/cursor/cursor-target";
import type { ProjectSummary } from "@/types/content";

export function ProjectCard({ project, index = 0 }: { project: ProjectSummary; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      layout
    >
      <CursorTarget label="Explore">
        <Magnetic strength={0.04}>
          <Link href={`/projects/${project.slug}`} className="group block">
            <article className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
              <Image
                src={project.image}
                alt={`${project.name}, ${project.location}`}
                fill
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 90vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                <span
                  className={`text-[10px] font-medium uppercase tracking-[0.2em] ${
                    project.status === "Delivered" ? "text-paper/70" : "text-bronze"
                  }`}
                >
                  {project.status}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-paper/50">
                  {project.type}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 group-hover:translate-y-0">
                <h3 className="font-heading text-2xl font-light text-paper lg:text-[26px]">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm text-paper/60">{project.location}</p>
                <p className="mt-4 max-h-0 overflow-hidden text-sm leading-relaxed text-paper/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {project.description}
                </p>
              </div>

              <div className="absolute inset-0 border border-paper/0 transition-colors duration-500 group-hover:border-paper/15" />
            </article>
          </Link>
        </Magnetic>
      </CursorTarget>
    </motion.div>
  );
}
