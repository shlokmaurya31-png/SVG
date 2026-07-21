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
    images: ["/images/careers-culture.jpg"],
  },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Join Us"
        title="Build what stays standing."
        subtitle="We hire people who take the same discipline into their work that we take into every foundation we pour."
        image="/images/careers-office.jpg"
        imageAlt="SVG Realty careers"
      />
      <Culture />
      <Benefits />
      <HiringTimeline />
      <CareersClient />
    </>
  );
}
