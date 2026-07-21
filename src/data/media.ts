import type { Article } from "@/types/content";

export const articles: Article[] = [
  {
    slug: "svg-town-square-topping-out",
    category: "Press Release",
    title: "SVG Town Square reaches structural topping-out on both towers",
    excerpt: "Twin commercial towers at Alpha-2 reach full height ahead of interior fit-out, keeping the 215,000 sq ft development on its published schedule.",
    body: [
      "Both towers at SVG Town Square have reached their full structural height, marking a key milestone for the 215,000 sq ft commercial mixed-use development in Alpha-2, Greater Noida.",
      "With the structural frame complete, work now shifts to façade installation, MEP fit-out and the shared civic plaza connecting both towers — retail, F&B and premium office suites are on track for the development's published handover window.",
      "\"Topping out on schedule is exactly the milestone we build our timelines around,\" said the project's site leadership team. \"The next phase is where the building starts to feel real — glass, interiors, and the plaza that ties both towers together.\"",
    ],
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop",
    date: "2026-05-12",
    readTime: "3 min",
    featured: true,
  },
  {
    slug: "miraj-cinema-india-expo-plaza",
    category: "News",
    title: "Miraj Cinema opens its doors at India Expo Plaza",
    excerpt: "Greater Noida's Knowledge Park-2 welcomes a new entertainment anchor, completing the retail and leisure mix at one of SVG's flagship deliveries.",
    body: [
      "Miraj Cinema has officially opened at India Expo Plaza, Knowledge Park-2 — completing the entertainment and leisure component of one of SVG Realty's flagship retail deliveries.",
      "The multiplex joins an established mix of retail and F&B tenants at the plaza, giving the Knowledge Park-2 corridor a full day-to-night destination rather than a daytime shopping stop alone.",
      "The opening caps a delivery that SVG counts among its most complex retail-and-entertainment developments to date, and reflects the same tenant-curation discipline the leasing team applies across every SVG commercial address.",
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    date: "2025-11-03",
    readTime: "2 min",
  },
  {
    slug: "greater-noida-commercial-corridor",
    category: "Blog",
    title: "Why Greater Noida's Alpha sectors are becoming a commercial corridor",
    excerpt: "Connectivity upgrades and industrial growth are reshaping demand along the Alpha-1 and Alpha-2 sectors — here's what it means for occupiers and investors.",
    body: [
      "The Alpha sectors of Greater Noida have quietly shifted from a primarily residential footprint to one of the region's more active commercial corridors — and the numbers behind that shift are worth understanding.",
      "Improved highway access, proximity to the Noida International Airport corridor, and steady industrial growth nearby have all combined to pull retail, office and mixed-use demand toward Alpha-1 and Alpha-2 over the last several years.",
      "For occupiers, that means better footfall fundamentals than a purely residential catchment. For investors, it means the sectors carrying developments like SVG Town Square are positioned ahead of, rather than behind, the region's growth curve.",
    ],
    image: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?q=80&w=1600&auto=format&fit=crop",
    date: "2025-09-18",
    readTime: "5 min",
  },
  {
    slug: "on-time-every-time-construction-discipline",
    category: "Blog",
    title: "Inside 'On Time. Every Time.' — how we hold construction schedules",
    excerpt: "A look at the weekly audit process that has kept twelve SVG projects on schedule, in a market where delayed possession is the norm.",
    body: [
      "Delayed possession is common enough in Indian real estate that buyers have come to expect it. SVG's answer has been a simple, unglamorous discipline: a weekly schedule audit on every active site, without exception.",
      "Each site lead reports progress against a published timeline every week — not just internally, but in a form that can be shared with buyers and tenants on request. Slippage is flagged early, when it can still be corrected, rather than discovered at the handover date.",
      "It's not a complex system. It's just one that gets followed on every project, every week, regardless of scale — which is precisely why twelve SVG developments have been delivered on the schedule promised at booking.",
    ],
    image: "https://images.unsplash.com/photo-1541976590-713941681591?q=80&w=1600&auto=format&fit=crop",
    date: "2025-07-22",
    readTime: "4 min",
  },
  {
    slug: "svg-golf-avenue-launch-event",
    category: "Event",
    title: "SVG Golf Avenue investor preview, Site-C",
    excerpt: "An on-site walkthrough for prospective retail and hospitality tenants ahead of SVG Golf Avenue's scheduled completion.",
    body: [
      "SVG hosted an on-site preview of SVG Golf Avenue for prospective retail and hospitality tenants, offering a first look at the 6,098 sqm development overlooking Greater Noida's green corridor at Site-C.",
      "Attendees walked the site alongside the project's leasing and design teams, reviewing unit layouts, frontage options and the development's projected completion timeline.",
      "Enquiries from the preview are being processed on a rolling basis — prospective tenants interested in a similar walkthrough can reach the leasing team directly.",
    ],
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
    date: "2025-06-04",
    readTime: "2 min",
  },
  {
    slug: "svg-central-square-groundbreaking",
    category: "Press Release",
    title: "Groundbreaking begins at SVG Central Square, Sector Chi-Phi 3",
    excerpt: "Construction is officially underway on the 12,573 sqm mixed-use hub, the latest addition to SVG's Greater Noida portfolio.",
    body: [
      "Construction has officially broken ground at SVG Central Square in Sector Chi-Phi 3, the newest addition to SVG Realty's Greater Noida commercial portfolio.",
      "The 12,573 sqm mixed-use development is designed as a civic and commercial hub for the surrounding sectors, joining SVG Town Square and SVG Golf Avenue as the third of four landmarks currently under construction.",
      "Site mobilisation and foundation work are underway, with the project timeline to be published in full once design development is finalised.",
    ],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
    date: "2025-04-29",
    readTime: "2 min",
  },
];

export const articleCategories = ["All", "News", "Press Release", "Blog", "Event"] as const;

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}
