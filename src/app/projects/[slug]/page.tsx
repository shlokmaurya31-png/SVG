import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectDetails, getProjectBySlug } from "@/data/projects";
import { DetailHero } from "@/sections/projects/detail-hero";
import { DetailOverview } from "@/sections/projects/detail-overview";
import { DetailGallery } from "@/sections/projects/detail-gallery";
import { DetailAmenities } from "@/sections/projects/detail-amenities";
import { DetailProgress } from "@/sections/projects/detail-progress";
import { DetailLocation } from "@/sections/projects/detail-location";
import { DetailCta } from "@/sections/projects/detail-cta";

export function generateStaticParams() {
  return projectDetails.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: `${project.name} — ${project.description} Located at ${project.location}.`,
    openGraph: {
      title: `${project.name} — SVG Realty`,
      description: project.description,
      images: [project.heroImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <DetailHero project={project} />
      <DetailOverview project={project} />
      <DetailGallery project={project} />
      <DetailAmenities project={project} />
      <DetailProgress project={project} />
      <DetailLocation project={project} />
      <DetailCta project={project} />
    </>
  );
}
