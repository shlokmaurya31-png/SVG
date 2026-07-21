import type { ProjectDetail, ProjectType } from "@/types/content";
import { projects as baseProjects } from "@/lib/data";

// Maps each real project (from lib/data.ts) to its detail-page category and
// expands it with gallery/specification content for the project detail template.

const categoryMap: Record<string, ProjectType> = {
  "svg-town-square": "Commercial",
  "svg-golf-avenue": "Mixed-Use",
  "svg-central-square": "Mixed-Use",
  "india-expo-plaza": "Retail",
  "svg-galleria": "Retail",
  "svg-heights": "Residential",
  "svg-residency": "Residential",
  "svg-warehouse": "Industrial",
};

const galleryPool = [
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1444723121867-7a241cacace9?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
];

function galleryFor(index: number, primary: string): string[] {
  const rest = galleryPool.filter((img) => img !== primary);
  return [primary, rest[index % rest.length], rest[(index + 2) % rest.length], rest[(index + 4) % rest.length]];
}

export const projectDetails: ProjectDetail[] = baseProjects.map((p, i) => ({
  ...p,
  type: categoryMap[p.slug] ?? "Commercial",
  heroImage: p.image,
  gallery: galleryFor(i, p.image),
  overview:
    p.status === "Delivered"
      ? `${p.name} stands today as a finished promise — designed for ${p.type.toLowerCase()} use in ${p.location}, and delivered on the schedule we committed to at launch. ${p.description}`
      : `${p.name} is currently under construction in ${p.location}, engineered for ${p.type.toLowerCase()} use and built to the same discipline behind every SVG address. ${p.description}`,
  specifications: [
    { label: "Location", value: p.location },
    { label: "Type", value: p.type },
    { label: "Status", value: p.status },
    { label: "Area", value: p.area ?? "On request" },
    { label: "Developer", value: "Shri Vinayaka Group" },
    { label: "Structure", value: "RCC framed, seismic-compliant design" },
  ],
  amenities:
    p.type === "Residential"
      ? ["24/7 security & CCTV", "Landscaped gardens", "Power backup", "Dedicated parking", "Clubhouse access", "Children's play area"]
      : p.type === "Industrial"
        ? ["Heavy vehicle access", "24/7 security", "Fire safety systems", "High-clearance loading docks", "Power backup", "Ample yard space"]
        : ["24/7 security & CCTV", "Ample parking", "Power backup", "High-speed elevators", "Fire safety compliance", "Retail & F&B frontage"],
  floorPlans:
    p.type === "Residential"
      ? [
          { label: "2 BHK", area: "1,150 sq ft", units: "Available" },
          { label: "3 BHK", area: "1,650 sq ft", units: "Available" },
          { label: "4 BHK Penthouse", area: "2,400 sq ft", units: "Limited" },
        ]
      : [
          { label: "Retail Unit", area: "450 – 1,200 sq ft", units: "Available" },
          { label: "Office Floor Plate", area: "8,000 sq ft", units: "Available" },
          { label: "Anchor Space", area: "15,000+ sq ft", units: "On request" },
        ],
  timeline: [
    { label: "Land Acquisition", status: "done" },
    { label: "Approvals & Design", status: "done" },
    { label: "Construction", status: p.status === "Delivered" ? "done" : "current" },
    { label: "Handover", status: p.status === "Delivered" ? "done" : "upcoming" },
  ],
  nearby: [
    { label: "Metro Connectivity", distance: "1.2 km" },
    { label: "National Highway Access", distance: "0.8 km" },
    { label: "Schools & Hospitals", distance: "2.0 km" },
    { label: "Knowledge Park", distance: "3.5 km" },
  ],
}));

export function getProjectBySlug(slug: string) {
  return projectDetails.find((p) => p.slug === slug);
}
