import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { ProcessTimeline } from "@/sections/process/process-timeline";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "From discovery to post-handover support — the six-stage process behind every SVG Realty development.",
  openGraph: {
    title: "Our Process — SVG Realty",
    description: "Discovery, planning, design, execution, delivery and support.",
    images: ["https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop"],
  },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How We Build"
        title="Six stages. Zero shortcuts."
        subtitle="Every SVG development moves through the same disciplined process — the reason our schedules hold."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop"
        imageAlt="SVG Realty development process"
        height="compact"
      />
      <ProcessTimeline />
      <CtaBand
        title="See the process in action."
        body="Four landmarks are moving through this exact process in Greater Noida right now."
        primary={{ label: "View Projects", href: "/projects" }}
        secondary={{ label: "Our Services", href: "/services" }}
      />
    </>
  );
}
