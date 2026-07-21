"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { team } from "@/lib/data";

export function Team() {
  return (
    <section id="team" className="relative bg-ink px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-center gap-4 lg:mb-24">
          <span className="h-px w-12 bg-paper/30" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-paper/50">
            Leadership
          </span>
        </div>

        <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 lg:gap-24">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamCard({
  member,
  delay,
}: {
  member: (typeof team)[number];
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={delay}>
      <CursorTarget label="View">
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="group relative aspect-[3/4] w-full overflow-hidden"
        >
          <motion.div
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="(min-width: 640px) 40vw, 90vw"
              className="object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
            <h3 className="font-heading text-2xl font-light text-paper lg:text-3xl">
              {member.name}
            </h3>
            <p className="mt-1 text-[12px] uppercase tracking-[0.15em] text-bronze">
              {member.role}
            </p>
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: hovered ? 1 : 0, height: hovered ? "auto" : 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-sm overflow-hidden text-sm leading-relaxed text-paper/70"
            >
              {member.bio}
            </motion.p>
          </div>
        </div>
      </CursorTarget>
    </Reveal>
  );
}
