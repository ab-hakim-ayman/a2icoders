import I18n from "@/shared/components/I18n";
import { AppError } from "@/core/server/http/errors";
import { bumpPublicCacheVersion } from "@/core/server/cache";
import { syncMediaAttachments  } from "@/features/media/utils/media-attachment-sync";
import { teamRepository } from "../repositories/team.repository";
import { CreateTeamPayload, UpdateTeamPayload, TeamQueryValidated } from "../types/team.types";

export const teamService = {
  async getAll(params: TeamQueryValidated) {
    return teamRepository.findAll(params);
  },
  async getById(id: string) {
    const team = await teamRepository.findById(id);
    if (!team) throw AppError.notFound("Team not found");
    return team;
  },
  async getBySlug(slug: string) {
    const team = await teamRepository.findBySlug(slug);
    if (!team) throw AppError.notFound("Team not found");
    if (team.status === "ARCHIVED") throw AppError.notFound("Team not available");
    return team;
  },
  async getPublished(limit?: number) {
    return teamRepository.findPublished(limit);
  },
  async create(data: CreateTeamPayload, actorId?: string | null) {
    const existing = await teamRepository.findBySlug(data.slug);
    if (existing) throw AppError.conflict('Team with slug"' + data.slug + '" already exists');
    const createData: any = {
      title: data.title,
      slug: data.slug,
      shortDesc: data.shortDesc || null,
      contentJson: data.contentJson ?? null,
      heroImage: data.heroImage || null,
      ogImage: data.ogImage || null,
      type: data.type,
      order: data.order,
      status: data.status,
      publishedAt: data.status === "PUBLISHED" ? new Date() : null,
      archivedAt: data.status === "ARCHIVED" ? new Date() : null,
    };
    if (actorId) {
      createData.createdBy = { connect: { id: actorId } };
      createData.updatedBy = { connect: { id: actorId } };
    }
    const result = await teamRepository.create(createData);
    await syncMediaAttachments(
      "team",
      result.id,
      [
        {
          fieldName: "heroImage",
          value: result.heroImage,
          usageType: "BANNER",
          altText: data.heroImageAlt,
          isNewUpload: true,
        },
        {
          fieldName: "ogImage",
          value: result.ogImage,
          usageType: "OTHER",
          altText: data.ogImageAlt,
          isNewUpload: true,
        },
      ],
      actorId
    );
    await bumpPublicCacheVersion("teams");
    return result;
  },
  async update(id: string, data: UpdateTeamPayload, actorId?: string | null) {
    const existing = await teamRepository.findById(id);
    if (!existing) throw AppError.notFound("Team not found");
    if (data.slug && data.slug !== existing.slug) {
      const slugExists = await teamRepository.findBySlug(data.slug);
      if (slugExists) throw AppError.conflict('Team with slug"' + data.slug + '" already exists');
    }
    const updateData: any = {
      ...(data.title !== undefined ? { title: data.title } : {}),
      ...(data.slug !== undefined ? { slug: data.slug } : {}),
      ...(data.shortDesc !== undefined ? { shortDesc: data.shortDesc || null } : {}),
      ...(data.contentJson !== undefined ? { contentJson: data.contentJson ?? null } : {}),
      ...(data.heroImage !== undefined ? { heroImage: data.heroImage || null } : {}),
      ...(data.ogImage !== undefined ? { ogImage: data.ogImage || null } : {}),
      ...(data.type !== undefined ? { type: data.type } : {}),
      ...(data.order !== undefined ? { order: data.order } : {}),
      ...(data.status !== undefined
        ? { status: data.status, publishedAt: data.status === "PUBLISHED" ? new Date() : null }
        : {}),
      ...(data.status !== undefined
        ? {
            archivedAt: data.status === "ARCHIVED" ? existing.archivedAt || new Date() : null,
          }
        : {}),
    };
    if (actorId) {
      updateData.updatedBy = { connect: { id: actorId } };
    }
    const result = await teamRepository.update(id, updateData);
    await syncMediaAttachments(
      "team",
      result.id,
      [
        {
          fieldName: "heroImage",
          value: result.heroImage,
          usageType: "BANNER",
          altText: data.heroImageAlt,
          isNewUpload: data.heroImage !== existing.heroImage,
        },
        {
          fieldName: "ogImage",
          value: result.ogImage,
          usageType: "OTHER",
          altText: data.ogImageAlt,
          isNewUpload: data.ogImage !== existing.ogImage,
        },
      ],
      actorId
    );
    await bumpPublicCacheVersion("teams");
    return result;
  },
  async delete(id: string, actorId?: string | null) {
    const existing = await teamRepository.findById(id);
    if (!existing) throw AppError.notFound("Team not found");
    if (actorId) {
      await teamRepository.update(id, { updatedBy: { connect: { id: actorId } } });
    }
    const result = await teamRepository.softDelete(id);
    await syncMediaAttachments(
      "team",
      result.id,
      [
        { fieldName: "heroImage", value: null, usageType: "BANNER" },
        { fieldName: "ogImage", value: null, usageType: "OTHER" },
      ],
      actorId
    );
    await bumpPublicCacheVersion("teams");
    return result;
  },
};
