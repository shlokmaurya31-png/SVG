"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic } from "@/components/animations/magnetic";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { projects } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function ProjectGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const distance = track.scrollWidth - window.innerWidth;
      if (distance <= 0) return;

      const tween = gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.scrollTrigger?.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="relative overflow-hidden bg-ink py-24 lg:h-screen lg:py-0">
      <div className="flex h-full flex-col justify-center">
        <div className="mb-10 flex items-center gap-4 px-6 lg:mb-14 lg:px-12">
          <span className="h-px w-12 bg-paper/30" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-paper/50">
            The Portfolio
          </span>
        </div>

        <div
          ref={trackRef}
          className="hide-scrollbar flex gap-6 overflow-x-auto px-6 will-change-transform lg:gap-8 lg:overflow-visible lg:px-12"
        >
          {projects.map((project) => (
            <CursorTarget key={project.slug} label="View" as="div" className="shrink-0">
              <Magnetic strength={0.06} className="block">
                <article className="group relative h-[64vh] w-[78vw] shrink-0 overflow-hidden rounded-sm sm:w-[52vw] lg:h-[70vh] lg:w-[32vw]">
                  <Image
                    src={project.image}
                    alt={`${project.name}, ${project.location}`}
                    fill
                    sizes="(min-width: 1024px) 32vw, 78vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />

                  <div className="absolute left-0 top-0 flex w-full items-center justify-between p-6">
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

                  <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 group-hover:translate-y-0 lg:p-8">
                    <h3 className="font-heading text-2xl font-light text-paper lg:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-paper/60">{project.location}</p>
                    <p className="mt-4 max-h-0 overflow-hidden text-sm leading-relaxed text-paper/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                      {project.description}
                    </p>
                  </div>

                  <div className="absolute inset-0 border border-paper/0 transition-colors duration-500 group-hover:border-paper/15" />
                </article>
              </Magnetic>
            </CursorTarget>
          ))}

          <div className="hidden w-6 shrink-0 lg:block" />
        </div>
      </div>
    </section>
  );
}
