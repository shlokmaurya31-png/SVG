"use client";

import { SplitWords } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function CtaBand({
  title,
  body,
  primary,
  secondary,
}: {
  title: string;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-paper px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <SplitWords
            text={title}
            className="block font-heading text-4xl font-light leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          />
          {body && (
            <Reveal delay={0.3} className="mt-6 max-w-lg">
              <p className="text-base leading-relaxed text-ink/60 lg:text-lg">{body}</p>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.4} className="flex flex-wrap items-center gap-4">
          <MagneticButton href={primary.href} cursorLabel="Open">
            {primary.label}
          </MagneticButton>
          {secondary && (
            <MagneticButton href={secondary.href} variant="outline" cursorLabel="View">
              {secondary.label}
            </MagneticButton>
          )}
        </Reveal>
      </div>
    </section>
  );
}
