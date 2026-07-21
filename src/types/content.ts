// Shared content types — structured so this layer can later be swapped
// for a headless CMS (Sanity/Payload/Strapi) without touching UI components.

export type ProjectType = "Commercial" | "Residential" | "Mixed-Use" | "Industrial" | "Retail";
export type ProjectStatus = "Delivered" | "Under Construction";

export type ProjectSummary = {
  slug: string;
  name: string;
  location: string;
  type: ProjectType;
  status: ProjectStatus;
  area?: string;
  image: string;
  description: string;
};

export type ProjectDetail = ProjectSummary & {
  heroImage: string;
  gallery: string[];
  overview: string;
  specifications: { label: string; value: string }[];
  amenities: string[];
  floorPlans: { label: string; area: string; units?: string }[];
  timeline: { label: string; status: "done" | "current" | "upcoming" }[];
  nearby: { label: string; distance: string }[];
};

export type ServiceItem = {
  id: string;
  index: string;
  title: string;
  summary: string;
  body: string;
  image: string;
  points: string[];
};

export type ProcessStep = {
  index: string;
  title: string;
  summary: string;
  detail: string;
};

export type ArticleCategory = "News" | "Press Release" | "Blog" | "Event";

export type Article = {
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  date: string;
  readTime: string;
  featured?: boolean;
};

export type JobOpening = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: "Full-Time" | "Internship" | "Contract";
  summary: string;
};

export type OfficeLocation = {
  label: string;
  address: string;
  phone: string;
  email: string;
};

export type CoreValue = {
  id: string;
  title: string;
  body: string;
};

export type Achievement = {
  value: number;
  suffix: string;
  label: string;
};
