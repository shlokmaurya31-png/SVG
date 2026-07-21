"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ServiceItem } from "@/types/content";

gsap.registerPlugin(ScrollTrigger);

export function ServicePanel({ service, index }: { service: ServiceItem; index: number }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!section || !bg || !content) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=100%",
          pin: true,
          pinSpacing: true,
        });

        gsap.fromTo(
          bg,
          { scale: 1.25 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top top", end: "+=100%", scrub: 1 },
          }
        );

        gsap.fromTo(
          content.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 60%", end: "top 20%", scrub: false, toggleActions: "play none none reverse" },
          }
        );

        return () => trigger.kill();
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div ref={sectionRef} className="relative flex h-screen min-h-[640px] w-full items-center overflow-hidden bg-ink">
      <div ref={bgRef} className="absolute inset-0">
        <Image src={service.image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      <div
        ref={contentRef}
        className={`relative z-10 flex w-full px-6 lg:px-12 ${isEven ? "justify-start" : "justify-end"}`}
      >
        <div className="max-w-xl">
          <span className="font-heading text-sm text-bronze">{service.index}</span>
          <h2 className="mt-4 font-heading text-5xl font-light leading-[1.02] text-paper sm:text-6xl lg:text-7xl">
            {service.title}
          </h2>
          <p className="mt-5 font-heading text-xl italic text-paper/80 sm:text-2xl">{service.summary}</p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/70">{service.body}</p>
          <ul className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {service.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-paper/60">
                <span className="size-1 shrink-0 rounded-full bg-bronze" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
