"use client";

import { Reveal } from "@/components/animations/reveal";
import { testimonials } from "@/lib/data";

const DOUBLED = [...testimonials, ...testimonials];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-paper py-28 lg:py-40">
      <div className="mx-auto mb-16 max-w-[1600px] px-6 lg:mb-20 lg:px-12">
        <div className="mb-8 flex items-center gap-4">
          <span className="h-px w-12 bg-ink/30" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-ink/50">
            Client Voices
          </span>
        </div>
        <Reveal>
          <h2 className="max-w-2xl font-heading text-4xl font-light leading-tight text-ink sm:text-5xl">
            Trust, delivered on schedule.
          </h2>
        </Reveal>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent lg:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent lg:w-40" />

        <div className="animate-marquee flex w-max gap-6 px-6 lg:gap-8">
          {DOUBLED.map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
}) {
  const rotate = index % 3 === 0 ? "-rotate-1" : index % 3 === 1 ? "rotate-0" : "rotate-1";

  return (
    <div
      className={`w-[85vw] shrink-0 rounded-lg border border-ink/10 bg-white/40 p-8 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 hover:rotate-0 sm:w-[420px] lg:p-10 ${rotate}`}
    >
      <span className="font-heading text-6xl leading-none text-bronze/50">&ldquo;</span>
      <p className="-mt-6 font-heading text-xl font-light leading-snug text-ink sm:text-2xl">
        {testimonial.quote}
      </p>
      <p className="mt-8 text-[12px] uppercase tracking-[0.15em] text-ink/50">
        {testimonial.name}
      </p>
    </div>
  );
}
