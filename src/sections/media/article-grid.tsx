"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { articles, articleCategories } from "@/data/media";
import type { ArticleCategory } from "@/types/content";

export function ArticleGrid() {
  const [category, setCategory] = useState<ArticleCategory | "All">("All");
  const rest = articles.filter((a) => !a.featured);

  const filtered = useMemo(
    () => (category === "All" ? rest : rest.filter((a) => a.category === category)),
    [category, rest]
  );

  return (
    <section className="bg-paper px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-wrap gap-2 border-b border-ink/10 pb-10">
          {articleCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-5 py-2 text-[12px] uppercase tracking-[0.1em] transition-colors ${
                category === c
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 text-ink/60 hover:border-ink/50 hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((article, i) => (
              <motion.div
                key={article.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <CursorTarget label="Open">
                  <Link href={`/media/${article.slug}`} className="group block">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 90vw"
                        className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
                      />
                    </div>
                    <span className="mt-5 block text-[11px] font-medium uppercase tracking-[0.15em] text-bronze">
                      {article.category}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-light leading-snug text-ink transition-colors group-hover:text-ink/70">
                      {article.title}
                    </h3>
                    <div className="mt-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.1em] text-ink/40">
                      <span>{formatDate(article.date)}</span>
                      <span className="h-1 w-1 rounded-full bg-ink/30" />
                      <span>{article.readTime}</span>
                    </div>
                  </Link>
                </CursorTarget>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
