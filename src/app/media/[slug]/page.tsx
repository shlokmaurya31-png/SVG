import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SplitWords } from "@/components/animations/split-text";
import { CtaBand } from "@/components/shared/cta-band";
import { articles, getArticleBySlug } from "@/data/media";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, images: [article.image] },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <article className="bg-paper px-6 pb-24 pt-32 lg:px-12 lg:pb-32 lg:pt-40">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Link
              href="/media"
              className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.15em] text-ink/50 hover:text-ink"
            >
              <ArrowLeft className="size-3.5" />
              All Media
            </Link>
          </Reveal>

          <span className="mt-10 block text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
            {article.category}
          </span>

          <SplitWords
            text={article.title}
            className="mt-5 block font-heading text-4xl font-light leading-tight text-ink sm:text-5xl"
          />

          <Reveal delay={0.3} className="mt-6 flex items-center gap-4 text-[12px] uppercase tracking-[0.1em] text-ink/40">
            <span>{formatDate(article.date)}</span>
            <span className="h-1 w-1 rounded-full bg-ink/30" />
            <span>{article.readTime} read</span>
          </Reveal>

          <Reveal delay={0.4} className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-sm">
            <Image src={article.image} alt={article.title} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
          </Reveal>

          <div className="mt-12 flex flex-col gap-6">
            {article.body.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className="text-lg leading-relaxed text-ink/70">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </article>
      <CtaBand
        title="Stay ahead of every milestone."
        primary={{ label: "All Media", href: "/media" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
