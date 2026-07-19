import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import { technologyService } from "@/features/technology/server";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getTechnology(id: string) {
  const technology = await technologyService.getById(id);
  if (technology.status !== "PUBLISHED") notFound();
  return technology;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const technology = await getTechnology(id);
    return {
      title: technology.title,
      description: `${technology.categories?.[0]?.title || "Technology"} technology profile`,
    };
  } catch {
    return { title: "Technology" };
  }
}

export default async function PublicTechnologyDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  const technology = await getTechnology(id).catch(() => notFound());
  const isImage = technology.logo ? /^(https?:\/\/|\/)/i.test(technology.logo) : false;

  return (
    <article className="bg-muted">
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/technologies"
        backLabel="Technologies"
        eyebrow="Core Technology"
        title={technology.title}
        description={`Explore our proficiency in ${technology.title}.`}
        badges={technology.categories?.[0] ? [technology.categories[0].title] : []}
        stats={[
          { label: "Tier", value: "Primary" }
        ]}
        videoSrc={undefined}
        imageSrc={isImage ? technology.logo || undefined : undefined}
        imageAlt={`${technology.title} technology banner`}
        imagePosition="center"
      />
    </article>
  );
}
