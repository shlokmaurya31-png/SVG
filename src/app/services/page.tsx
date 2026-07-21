import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { ServicesList } from "@/sections/services/services-list";

export const metadata: Metadata = {
  title: "Services",
  description:
    "From land acquisition to post-handover property management — the six disciplines behind every SVG Realty development.",
  openGraph: {
    title: "Services — SVG Realty",
    description: "Land acquisition, project development, construction, leasing, advisory and property management.",
    images: ["https://images.unsplash.com/photo-1541976590-713941681591?q=80&w=1600&auto=format&fit=crop"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Six disciplines. One standard."
        subtitle="From the first land survey to the last tenant fit-out, every stage of a landmark's life is handled in-house — to the same promise."
        image="https://images.unsplash.com/photo-1541976590-713941681591?q=80&w=1600&auto=format&fit=crop"
        imageAlt="SVG Realty services"
        height="compact"
      />
      <ServicesList />
      <CtaBand
        title="Ready to start a conversation?"
        body="Whether it's land, leasing, or long-term advisory — our team is ready to talk through the specifics of your project."
        primary={{ label: "Get In Touch", href: "/contact" }}
        secondary={{ label: "Our Process", href: "/process" }}
      />
    </>
  );
}
