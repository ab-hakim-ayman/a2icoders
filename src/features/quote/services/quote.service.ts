import I18n from "@/shared/components/I18n";
import { AppError } from "@/core/server/http/errors";
import { profileRepository } from "@/features/profile/server";
import { syncMediaAttachments  } from "@/features/media/utils/media-attachment-sync";
import { recordAuditEvent, type AuditTrailContext  } from "@/features/audit/utils/audit.helper";
import { quoteRepository } from "../repositories/quote.repository";
import { QuoteSchema, QuoteReorderSchema } from "../schemas/quote.schema";
import type {
  QuotePayload,
  QuoteQueryValidated,
  QuoteReorderPayload,
  QuoteResolvedPayload,
} from "../types/quote.types";
function getProfileSnapshot(profile: Awaited<ReturnType<typeof profileRepository.findById>>) {
  const authorName =
    profile?.fullName || profile?.user.name || profile?.user.email || "Unknown author";
  const authorDesignation = profile?.designation || profile?.headline || null;
  const authorPhoto = profile?.avatar || profile?.user.avatar || null;
  return { authorName, authorDesignation, authorPhoto };
}
async function resolveAuthorProfile(authorProfileId: string) {
  const profile = await profileRepository.findById(authorProfileId);
  if (!profile) {
    throw AppError.validation("Select a registered company profile");
  }
  if (profile.user.status !== "ACTIVE") {
    throw AppError.validation("Selected profile must belong to an active registered user");
  }
  return profile;
}
function buildResolvedPayload(
  data: QuotePayload,
  createdById: string | null,
  snapshot: {
    authorName: string;
    authorDesignation: string | null;
    authorPhoto: string | null;
  }
): QuoteResolvedPayload {
  return {
    title: data.title || null,
    quote: data.quote,
    authorProfileId: data.authorProfileId,
    authorName: snapshot.authorName,
    authorDesignation: data.authorDesignation || snapshot.authorDesignation,
    authorCompany: data.authorCompany || null,
    authorPhoto: data.authorPhoto || snapshot.authorPhoto,
    createdById,
    updatedById: createdById,
    type: data.type,
    isFeatured: data.isFeatured,
    status: data.status,
    order: data.order,
  };
}
export const quoteService = {
  async getAll(params: QuoteQueryValidated) {
    return quoteRepository.findAll(params);
  },
  async getById(id: string) {
    const quote = await quoteRepository.findById(id);
    if (!quote) throw AppError.notFound("Quote not found");
    return quote;
  },
  async getPublished(params: Partial<QuoteQueryValidated> = {}) {
    const quotes = await quoteRepository.findPublished(params);
    return quotes;
  },
  async getFeatured() {
    const quotes = await quoteRepository.findFeatured();
    return quotes;
  },
  async create(data: QuotePayload, createdById: string, audit?: AuditTrailContext) {
    const validated = QuoteSchema.parse(data);
    const profile = await resolveAuthorProfile(validated.authorProfileId);
    const snapshot = getProfileSnapshot(profile);
    const result = await quoteRepository.create({
      ...buildResolvedPayload(validated, createdById, snapshot),
      updatedById: createdById,
    });
    await recordAuditEvent({
      actor: createdById ? { id: createdById } : null,
      request: audit?.request,
      action: "CREATE",
      entityType: "quote",
      entityId: result.id,
      newValues: result as unknown as Record<string, unknown>,
    });
    await syncMediaAttachments(
      "quote",
      result.id,
      [
        {
          fieldName: "authorPhoto",
          value: result.authorPhoto,
          usageType: "AVATAR",
          isPrimary: true,
        },
      ],
      createdById
    );
    return result;
  },
  async update(
    id: string,
    data: QuotePayload,
    updatedById?: string | null,
    audit?: AuditTrailContext
  ) {
    const existing = await quoteRepository.findById(id);
    if (!existing) throw AppError.notFound("Quote not found");
    const validated = QuoteSchema.parse(data);
    const profile = await resolveAuthorProfile(validated.authorProfileId);
    const snapshot = getProfileSnapshot(profile);
    const result = await quoteRepository.update(id, {
      ...buildResolvedPayload(validated, existing.createdById, snapshot),
      updatedById: updatedById ?? existing.updatedById ?? existing.createdById,
    });
    const updateActorId = updatedById ?? existing.updatedById ?? existing.createdById;
    await recordAuditEvent({
      actor: updateActorId ? { id: updateActorId } : null,
      request: audit?.request,
      action: "UPDATE",
      entityType: "quote",
      entityId: id,
      oldValues: existing as unknown as Record<string, unknown>,
      newValues: result as unknown as Record<string, unknown>,
    });
    await syncMediaAttachments(
      "quote",
      result.id,
      [
        {
          fieldName: "authorPhoto",
          value: result.authorPhoto,
          usageType: "AVATAR",
          isPrimary: true,
        },
      ],
      updatedById
    );
    return result;
  },
  async delete(id: string, audit?: AuditTrailContext) {
    const existing = await quoteRepository.findById(id);
    if (!existing) throw AppError.notFound("Quote not found");
    const result = await quoteRepository.delete(id);
    await recordAuditEvent({
      actor: existing.createdById ? { id: existing.createdById } : null,
      request: audit?.request,
      action: "DELETE",
      entityType: "quote",
      entityId: id,
      oldValues: existing as unknown as Record<string, unknown>,
    });
    return result;
  },
  async publish(
    id: string,
    status: import("@prisma/client").Status,
    updatedById?: string | null,
    audit?: AuditTrailContext
  ) {
    const existing = await quoteRepository.findById(id);
    if (!existing) throw AppError.notFound("Quote not found");
    const result = await quoteRepository.publish(
      id,
      status,
      updatedById ?? existing.updatedById ?? existing.createdById
    );
    const publishActorId = updatedById ?? existing.updatedById ?? existing.createdById;
    await recordAuditEvent({
      actor: publishActorId ? { id: publishActorId } : null,
      request: audit?.request,
      action: status === "PUBLISHED" ? "PUBLISH" : "UNPUBLISH",
      entityType: "quote",
      entityId: id,
      oldValues: { status: existing.status },
      newValues: { status },
    });
    return result;
  },
  async feature(
    id: string,
    isFeatured: boolean,
    updatedById?: string | null,
    audit?: AuditTrailContext
  ) {
    const existing = await quoteRepository.findById(id);
    if (!existing) throw AppError.notFound("Quote not found");
    const result = await quoteRepository.feature(
      id,
      isFeatured,
      updatedById ?? existing.updatedById ?? existing.createdById
    );
    const featureActorId = updatedById ?? existing.updatedById ?? existing.createdById;
    await recordAuditEvent({
      actor: featureActorId ? { id: featureActorId } : null,
      request: audit?.request,
      action: isFeatured ? "FEATURE" : "UNFEATURE",
      entityType: "quote",
      entityId: id,
      oldValues: { isFeatured: existing.isFeatured },
      newValues: { isFeatured },
    });
    return result;
  },
  async reorder(data: QuoteReorderPayload, updatedById?: string | null, audit?: AuditTrailContext) {
    const validated = QuoteReorderSchema.parse(data);
    const result = await quoteRepository.reorder(validated.items, updatedById);
    await recordAuditEvent({
      actor: updatedById ? { id: updatedById } : null,
      request: audit?.request,
      action: "UPDATE",
      entityType: "quote",
      newValues: { reordered: validated.items.length },
    });
    return result;
  },
};
