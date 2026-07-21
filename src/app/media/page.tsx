import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { FeaturedArticle } from "@/sections/media/featured-article";
import { ArticleGrid } from "@/sections/media/article-grid";
import { articles } from "@/data/media";

export const metadata: Metadata = {
  title: "Media",
  description:
    "News, press releases, blog posts and events from SVG Realty — company updates on our developments across Greater Noida and Noida.",
  openGraph: {
    title: "Media — SVG Realty",
    description: "News, press releases, blog posts and events from SVG Realty.",
    images: ["https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop"],
  },
};

export default function MediaPage() {
  const featured = articles.find((a) => a.featured) ?? articles[0];

  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title="Updates from every SVG address."
        subtitle="Construction milestones, press releases, and perspective on Greater Noida's real estate market."
        image="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop"
        imageAlt="SVG Realty media and press"
        height="compact"
      />
      <FeaturedArticle article={featured} />
      <ArticleGrid />
      <CtaBand
        title="Press or media enquiry?"
        body="Reach our team directly for interviews, statements or asset requests."
        primary={{ label: "Contact Media Team", href: "/contact" }}
      />
    </>
  );
}
