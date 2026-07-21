import type { CoreValue, Achievement } from "@/types/content";

export const aboutHero = {
  eyebrow: "Our Story",
  headline: "Three decades of intent, poured into concrete.",
  image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop",
};

export const story = {
  eyebrow: "How We Began",
  paragraphs: [
    "Shri Vinayaka Group started with a simple conviction: that a developer's word should be worth more than its marketing. In a market where delayed possession had become the norm, we built our name on the opposite promise.",
    "From the first plaza in Bulandshahr to the twin towers now rising in Alpha-2, every SVG address has carried the same discipline — sound land acquisition, honest design, and a construction schedule we hold ourselves to without exception.",
    "Today, Greater Noida and Noida carry twelve delivered SVG landmarks and four more underway — each one a continuation of the same founding promise: On Time. Every Time.",
  ],
  image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop",
};

export const missionVision = {
  mission: {
    title: "Mission",
    body: "To deliver exceptional commercial, retail and residential developments on schedule — upholding quality, integrity and customer satisfaction as non-negotiable standards on every project we undertake.",
  },
  vision: {
    title: "Vision",
    body: "To be the benchmark for real estate development in North India — recognized not for scale alone, but for the trust we build alongside every structure.",
  },
};

export const coreValues: CoreValue[] = [
  {
    id: "integrity",
    title: "Integrity",
    body: "Every commitment we make is a promise we intend to keep — in contracts, in construction, and in every conversation with the families and businesses who trust us.",
  },
  {
    id: "quality",
    title: "Quality",
    body: "From foundation to finish, our developments are held to a standard that outlasts trends — materials, craftsmanship and design built for decades.",
  },
  {
    id: "on-time",
    title: "On-Time Delivery",
    body: "\"On Time. Every Time.\" is the operating discipline behind every one of our twelve delivered landmarks.",
  },
  {
    id: "transparency",
    title: "Transparency",
    body: "Honest communication from booking to handover and beyond — because trust, once built, is the only foundation worth building on.",
  },
];

export const achievements: Achievement[] = [
  { value: 12, suffix: "+", label: "Projects Delivered" },
  { value: 4, suffix: "", label: "Landmarks Underway" },
  { value: 450, suffix: "K+", label: "Sq Ft Under Development" },
  { value: 2, suffix: "", label: "Cities of Operation" },
];

export const whyChoose = [
  {
    title: "A Verifiable Track Record",
    body: "Twelve delivered projects across Greater Noida, Noida and Bulandshahr — not promises, addresses you can visit today.",
  },
  {
    title: "Leadership That Stays Close",
    body: "Ankur and Neeraj Mittal remain personally involved in every development, from land acquisition through handover.",
  },
  {
    title: "Construction Discipline",
    body: "Our schedules are built with realistic buffers and monitored weekly — the reason 'On Time. Every Time.' isn't just a tagline.",
  },
  {
    title: "Support Beyond Handover",
    body: "Our relationship with buyers and tenants doesn't end at possession — post-handover service is part of the promise.",
  },
];

export const partners = [
  "Uttar Pradesh RERA Registered",
  "Greater Noida Industrial Development Authority",
  "Noida Authority",
  "Miraj Entertainment",
];

export const aboutCta = {
  title: "Come see what we've built.",
  body: "Twelve landmarks. Four more underway. Schedule a visit to any SVG address and judge our promise for yourself.",
};
