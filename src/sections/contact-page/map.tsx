"use client";

import { Reveal } from "@/components/animations/reveal";

export function ContactMap() {
  return (
    <section className="bg-paper px-6 pb-24 lg:px-12 lg:pb-32">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="aspect-[21/9] w-full overflow-hidden rounded-sm grayscale transition-all duration-700 hover:grayscale-0">
          <iframe
            title="SVG Realty offices — Greater Noida & Noida"
            src="https://www.google.com/maps?q=Greater+Noida,+Uttar+Pradesh,+India&output=embed"
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}
