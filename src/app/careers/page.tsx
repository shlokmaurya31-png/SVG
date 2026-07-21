import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Culture } from "@/sections/careers/culture";
import { Benefits } from "@/sections/careers/benefits";
import { HiringTimeline } from "@/sections/careers/hiring-timeline";
import { CareersClient } from "@/sections/careers/careers-client";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join SVG Realty — open roles across construction, leasing, project development, sales and property management in Greater Noida and Noida.",
  openGraph: {
    title: "Careers — SVG Realty",
    description: "Open roles across construction, leasing, project development and property management.",
    images: ["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop"],
  },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Join Us"
        title="Build what stays standing."
        subtitle="We hire people who take the same discipline into their work that we take into every foundation we pour."
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop"
        imageAlt="SVG Realty careers"
      />
      <Culture />
      <Benefits />
      <HiringTimeline />
      <CareersClient />
    </>
  );
}
