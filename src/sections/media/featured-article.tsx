"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { Magnetic } from "@/components/animations/magnetic";
import type { Article } from "@/types/content";

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <section className="bg-paper px-6 pt-4 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <CursorTarget label="Open">
          <Magnetic strength={0.02}>
            <Link href={`/media/${article.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm lg:aspect-auto">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
              <Reveal delay={0.1} className="flex flex-col justify-center py-4 lg:py-0 lg:pl-8">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
                  Featured &middot; {article.category}
                </span>
                <h2 className="mt-5 font-heading text-3xl font-light leading-tight text-ink transition-colors group-hover:text-ink/70 sm:text-4xl lg:text-5xl">
                  {article.title}
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-ink/60">{article.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 text-[12px] uppercase tracking-[0.1em] text-ink/40">
                  <span>{formatDate(article.date)}</span>
                  <span className="h-1 w-1 rounded-full bg-ink/30" />
                  <span>{article.readTime} read</span>
                </div>
              </Reveal>
            </Link>
          </Magnetic>
        </CursorTarget>
      </div>
    </section>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
