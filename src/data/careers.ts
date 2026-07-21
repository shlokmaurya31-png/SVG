import type { JobOpening } from "@/types/content";

export const openings: JobOpening[] = [
  {
    slug: "site-engineer-greater-noida",
    title: "Site Engineer",
    department: "Construction",
    location: "Greater Noida",
    type: "Full-Time",
    summary: "Own day-to-day execution quality and schedule adherence on an active SVG commercial site.",
  },
  {
    slug: "leasing-manager-commercial",
    title: "Leasing Manager — Commercial",
    department: "Leasing",
    location: "Noida",
    type: "Full-Time",
    summary: "Lead tenant curation and lease negotiation across SVG's retail and office portfolio.",
  },
  {
    slug: "civil-quantity-surveyor",
    title: "Quantity Surveyor",
    department: "Construction",
    location: "Greater Noida",
    type: "Full-Time",
    summary: "Manage cost estimation, procurement tracking and vendor billing across live sites.",
  },
  {
    slug: "architectural-design-intern",
    title: "Architectural Design Intern",
    department: "Project Development",
    location: "Greater Noida",
    type: "Internship",
    summary: "Support master planning and design documentation for upcoming SVG developments.",
  },
  {
    slug: "investment-advisory-associate",
    title: "Investment Advisory Associate",
    department: "Sales & Advisory",
    location: "Noida",
    type: "Full-Time",
    summary: "Guide investors and homebuyers through SVG's project portfolio with full transparency.",
  },
  {
    slug: "facility-manager",
    title: "Facility Manager",
    department: "Property Management",
    location: "Greater Noida",
    type: "Full-Time",
    summary: "Oversee post-handover maintenance and tenant support across delivered SVG properties.",
  },
];

export const departments = ["All", "Construction", "Leasing", "Project Development", "Sales & Advisory", "Property Management"] as const;

export const benefits = [
  { title: "Health Coverage", body: "Comprehensive medical insurance for you and your family." },
  { title: "Performance Bonus", body: "Annual bonus tied to project delivery and individual performance." },
  { title: "Learning Support", body: "Sponsored certifications and site-visit learning across live projects." },
  { title: "Growth Path", body: "A track record of promoting from within as our portfolio expands." },
];

export const hiringTimeline = [
  { index: "01", title: "Application", body: "Submit your details and resume through the listing that fits you best." },
  { index: "02", title: "Screening", body: "Our team reviews your background against the role within 5 business days." },
  { index: "03", title: "Interview", body: "A conversation with the hiring manager — in person at our Greater Noida office where possible." },
  { index: "04", title: "Offer", body: "References and offer discussion, with full transparency on compensation and role scope." },
];
