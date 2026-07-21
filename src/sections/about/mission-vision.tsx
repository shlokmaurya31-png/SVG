"use client";

import { Reveal } from "@/components/animations/reveal";
import { missionVision } from "@/data/about";

export function MissionVision() {
  return (
    <section className="bg-ink px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-8">
        {[missionVision.mission, missionVision.vision].map((item, i) => (
          <Reveal key={item.title} delay={i * 0.15}>
            <div className={i === 1 ? "lg:border-l lg:border-paper/10 lg:pl-16" : ""}>
              <span className="font-heading text-sm text-bronze">0{i + 1}</span>
              <h2 className="mt-4 font-heading text-4xl font-light italic text-paper sm:text-5xl">
                {item.title}
              </h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/70">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
