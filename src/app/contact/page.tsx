import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/sections/contact-page/contact-form";
import { Offices } from "@/sections/contact-page/offices";
import { ContactMap } from "@/sections/contact-page/map";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach SVG Realty at ${brand.phone} or ${brand.email} — offices in Greater Noida and Noida, Uttar Pradesh.`,
  openGraph: {
    title: "Contact — SVG Realty",
    description: "Reach our team for sales, leasing, investment advisory or media enquiries.",
    images: ["https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1600&auto=format&fit=crop"],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's talk specifics."
        image="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1600&auto=format&fit=crop"
        imageAlt="Contact SVG Realty"
        height="compact"
      />
      <ContactForm />
      <Offices />
      <ContactMap />
    </>
  );
}
