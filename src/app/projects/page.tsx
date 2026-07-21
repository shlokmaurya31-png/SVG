import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { ProjectsExplorer } from "@/sections/projects/projects-explorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore SVG Realty's portfolio of commercial, residential, mixed-use and industrial developments across Greater Noida and Noida — delivered and under construction.",
  openGraph: {
    title: "Projects — SVG Realty",
    description: "Commercial, residential, mixed-use and industrial developments across Greater Noida and Noida.",
    images: ["/images/project-townsquare.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Portfolio"
        title="Landmarks, delivered and underway."
        subtitle="Twelve developments delivered. Four more under construction. Every one built on the same promise."
        image="/images/project-townsquare.jpg"
        imageAlt="SVG Realty project portfolio"
      />
      <Suspense fallback={null}>
        <ProjectsExplorer />
      </Suspense>
      <CtaBand
        title="Have a project in mind?"
        body="Whether you're looking to invest, lease, or partner on land — our team is ready to talk specifics."
        primary={{ label: "Talk to Us", href: "/contact" }}
        secondary={{ label: "Our Services", href: "/services" }}
      />
    </>
  );
}
