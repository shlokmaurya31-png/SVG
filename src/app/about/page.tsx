import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { Story } from "@/sections/about/story";
import { MissionVision } from "@/sections/about/mission-vision";
import { CoreValues } from "@/sections/about/core-values";
import { Achievements } from "@/sections/about/achievements";
import { WhyChoose } from "@/sections/about/why-choose";
import { Partners } from "@/sections/about/partners";
import { Timeline } from "@/sections/timeline";
import { Team } from "@/sections/team";
import { aboutHero, aboutCta } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Shri Vinayaka Group (SVG Realty) — three decades of intent behind twelve delivered landmarks across Greater Noida and Noida. Our story, values, leadership and track record.",
  openGraph: {
    title: "About SVG Realty",
    description: "The story, mission and leadership behind Shri Vinayaka Group's twelve delivered landmarks.",
    images: ["https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop"],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.headline}
        image={aboutHero.image}
        imageAlt="SVG Realty leadership and legacy"
      />
      <Story />
      <MissionVision />
      <CoreValues />
      <Timeline />
      <Achievements />
      <Team />
      <WhyChoose />
      <Partners />
      <CtaBand
        title={aboutCta.title}
        body={aboutCta.body}
        primary={{ label: "Explore Projects", href: "/projects" }}
        secondary={{ label: "Get In Touch", href: "/contact" }}
      />
    </>
  );
}
