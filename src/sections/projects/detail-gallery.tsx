"use client";

import Image from "next/image";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/animations/reveal";
import type { ProjectDetail } from "@/types/content";

export function DetailGallery({ project }: { project: ProjectDetail }) {
  return (
    <section className="bg-ink px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel light>Gallery</SectionLabel>
        </Reveal>

        <div className="hide-scrollbar mt-10 flex gap-5 overflow-x-auto pb-4">
          {project.gallery.map((src, i) => (
            <CursorTarget key={src + i} label="View" as="div" className="shrink-0">
              <div className="group relative h-[60vh] w-[80vw] shrink-0 overflow-hidden rounded-sm sm:w-[50vw] lg:h-[65vh] lg:w-[34vw]">
                <Image
                  src={src}
                  alt={`${project.name} gallery image ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 34vw, 80vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
              </div>
            </CursorTarget>
          ))}
        </div>
      </div>
    </section>
  );
}
