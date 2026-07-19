import { PrismaClient } from "@prisma/client";
import type { MediaEntityType } from "@/shared/types/media";

const ENTITY_TYPE_MAP: Record<string, MediaEntityType> = {
  "site-info": "SITE_INFO",
  about: "ABOUT",
  hero: "HERO",
  profile: "PROFILE",
  quote: "QUOTE",
  blog: "BLOG",
  industry: "INDUSTRY",
  project: "PROJECT",
  "case-study": "CASE_STUDY",
  service: "SERVICE",
  specialization: "SPECIALIZATION",
  event: "EVENT",
  achievement: "ACHIEVEMENT",
  gallery: "GALLERY",
  "gallery-item": "GALLERY_ITEM",
  client: "CLIENT",
  partner: "PARTNER",
  team: "TEAM",
  technology: "TECHNOLOGY",
  skill: "SKILL",
  category: "CATEGORY",
  tag: "TAG",
  career: "CAREER",
  "job-application": "JOB_APPLICATION",
  testimonial: "TESTIMONIAL",
};

export async function cleanupMediaAttachmentsForEntity(
  tx: Omit<PrismaClient, "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends">,
  entityType: string,
  entityId: string
) {
  const normalizedEntityType = ENTITY_TYPE_MAP[entityType];
  if (!normalizedEntityType) {
    throw new Error(`Unsupported media entity type: ${entityType}`);
  }

  await tx.mediaAttachment.deleteMany({
    where: {
      entityType: normalizedEntityType,
      entityId,
    },
  });
}
