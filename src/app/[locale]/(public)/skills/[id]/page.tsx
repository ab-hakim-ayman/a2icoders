import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import { skillService } from "@/features/skill/server";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getSkill(id: string) {
  const skill = await skillService.getById(id);
  if (skill.status !== "PUBLISHED") notFound();
  return skill;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const skill = await getSkill(id);
    return {
      title: skill.title,
      description: `${skill.categories?.[0]?.title || "Skill"} skill profile`,
    };
  } catch {
    return { title: "Skill" };
  }
}

export default async function PublicSkillDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  const skill = await getSkill(id).catch(() => notFound());
  const isImage = skill.icon ? /^(https?:\/\/|\/)/i.test(skill.icon) : false;
  const renderRawIcon = skill.icon
    ? skill.icon.trim().length <= 3 && !/\s/.test(skill.icon.trim())
    : false;

  return (
    <article className="bg-muted">
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/skills"
        backLabel="Skills"
        eyebrow="Skill Profile"
        title={skill.title}
        description={`Explore the ${skill.title} skill profile and related expertise.`}
        badges={skill.categories?.[0] ? [skill.categories[0].title] : []}
        stats={[
          { label: "Level", value: "Expert" }
        ]}
        videoSrc={undefined}
        imageSrc={isImage ? skill.icon || undefined : undefined}
        imageAlt={`${skill.title} skill banner`}
        imagePosition="center"
      />
    </article>
  );
}
