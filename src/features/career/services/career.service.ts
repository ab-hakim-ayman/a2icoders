import I18n from "@/shared/components/I18n";
import { ApplicationStatus } from "@/shared/types/enums";
import { Prisma } from "@prisma/client";

import { AppError } from "@/core/server/http/errors";
import { bumpPublicCacheVersion } from "@/core/server/cache";
import { syncMediaAttachments  } from "@/features/media/utils/media-attachment-sync";
import {
  CreateCareerSchema,
  UpdateCareerSchema,
  CreateJobApplicationSchema,
  UpdateJobApplicationSchema,
} from "../schemas/career.schema";
import { careerRepository } from "../repositories/career.repository";
import { jobApplicationRepository } from "../repositories/job-application.repository";
import { CreateCareerPayload, UpdateCareerPayload, CareerQueryValidated, CreateJobApplicationPayload, UpdateJobApplicationPayload } from "../types/career.types";

export const careerService = {
  async getAll(params: CareerQueryValidated) {
    return careerRepository.findAll(params);
  },
  async getById(id: string) {
    const career = await careerRepository.findById(id);
    if (!career) throw AppError.notFound("Career not found");
    return career;
  },
  async getBySlug(slug: string) {
    const career = await careerRepository.findBySlug(slug);
    if (!career) throw AppError.notFound("Career not found");
    if (career.status !== "PUBLISHED") throw AppError.notFound("Career not available");
    return career;
  },
  async getPublished(limit?: number) {
    return careerRepository.findPublished(limit);
  },
  async create(data: CreateCareerPayload, actorId?: string | null) {
    const validated = CreateCareerSchema.parse(data);
    const existing = await careerRepository.findBySlug(validated.slug);
    if (existing)
      throw AppError.conflict('Career with slug"' + validated.slug + '" already exists');
    const createData: Prisma.CareerCreateInput = {
      title: validated.title,
      slug: validated.slug,
      location: validated.location,
      type: validated.type,
      shortDesc: validated.shortDesc || null,
      contentJson: validated.contentJson || null,
      salaryRange: validated.salaryRange || null,
      status: validated.status,
      isOpen: validated.isOpen ?? true,
      order: validated.order,
      applicationDeadline: validated.applicationDeadline || null,
      ...(validated.status === "PUBLISHED" ? { publishedAt: new Date() } : {}),
      ...(validated.status === "ARCHIVED" ? { archivedAt: new Date() } : {}),
    };
    if (actorId) {
      createData.createdBy = { connect: { id: actorId } };
      createData.updatedBy = { connect: { id: actorId } };
    }
    const result = await careerRepository.create(createData);
    await bumpPublicCacheVersion("careers");
    return result;
  },
  async update(id: string, data: UpdateCareerPayload, actorId?: string | null) {
    const validated = UpdateCareerSchema.parse(data);
    const existing = await careerRepository.findById(id);
    if (!existing) throw AppError.notFound("Career not found");
    if (validated.slug && validated.slug !== existing.slug) {
      const slugExists = await careerRepository.findBySlug(validated.slug);
      if (slugExists)
        throw AppError.conflict('Career with slug"' + validated.slug + '" already exists');
    }
    const updateData: Prisma.CareerUpdateInput = {
      ...(validated.title !== undefined ? { title: validated.title } : {}),
      ...(validated.slug !== undefined ? { slug: validated.slug } : {}),
      ...(validated.location !== undefined ? { location: validated.location } : {}),
      ...(validated.type !== undefined ? { type: validated.type } : {}),
      ...(validated.shortDesc !== undefined ? { shortDesc: validated.shortDesc || null } : {}),
      ...(validated.contentJson !== undefined
        ? { contentJson: validated.contentJson || null }
        : {}),
      ...(validated.salaryRange !== undefined
        ? { salaryRange: validated.salaryRange || null }
        : {}),
      ...(validated.isOpen !== undefined ? { isOpen: validated.isOpen } : {}),
      ...(validated.order !== undefined ? { order: validated.order } : {}),
      ...(validated.applicationDeadline !== undefined
        ? { applicationDeadline: validated.applicationDeadline || null }
        : {}),
      ...(validated.status !== undefined
        ? {
            status: validated.status,
            ...(validated.status === "PUBLISHED" && existing.status !== "PUBLISHED"
              ? { publishedAt: existing.publishedAt || new Date() }
              : {}),
            ...(validated.status === "ARCHIVED" && existing.status !== "ARCHIVED"
              ? { archivedAt: new Date() }
              : {}),
          }
        : {}),
    };
    if (actorId) {
      updateData.updatedBy = { connect: { id: actorId } };
    }
    const result = await careerRepository.update(id, updateData);
    await bumpPublicCacheVersion("careers");
    return result;
  },
  async delete(id: string, actorId?: string | null) {
    const existing = await careerRepository.findById(id);
    if (!existing) throw AppError.notFound("Career not found");
    const result = await careerRepository.update(id, {
      status: "ARCHIVED",
      archivedAt: new Date(),
      ...(actorId ? { updatedBy: { connect: { id: actorId } } } : {}),
    } as any);
    await bumpPublicCacheVersion("careers");
    return result;
  },
  async submitApplication(data: CreateJobApplicationPayload) {
    const validated = CreateJobApplicationSchema.parse(data);
    const career = await careerRepository.findById(validated.careerId);
    if (!career || career.status !== "PUBLISHED") throw AppError.notFound("Career not found");
    const existing = await jobApplicationRepository.findByCareerAndEmail(
      validated.careerId,
      validated.email
    );
    if (existing) throw AppError.conflict("You have already applied for this position");
    const result = await jobApplicationRepository.create({
      career: { connect: { id: validated.careerId } },
      name: validated.name,
      email: validated.email,
      phone: validated.phone || null,
      resumeUrl: validated.resumeUrl || "",
      coverLetter: validated.coverLetter || null,
    });
    await syncMediaAttachments(
      "job-application",
      result.id,
      [{ fieldName: "resumeUrl", value: result.resumeUrl, usageType: "DOCUMENT" }],
      undefined
    );
    await bumpPublicCacheVersion("job-applications");
    return result;
  },
  async getApplications(params: {
    page: number;
    limit: number;
    search?: string;
    sort?: string;
    status?: string;
    careerId?: string;
  }) {
    return jobApplicationRepository.findAll({
      ...params,
      status: params.status ? (params.status as ApplicationStatus) : undefined,
    });
  },
  async getApplicationById(id: string) {
    const application = await jobApplicationRepository.findById(id);
    if (!application) throw AppError.notFound("Job application not found");
    return application;
  },
  async updateApplicationStatus(id: string, data: UpdateJobApplicationPayload) {
    const validated = UpdateJobApplicationSchema.parse(data);
    if (!validated.status) throw AppError.badRequest("Status is required");
    const existing = await jobApplicationRepository.findById(id);
    if (!existing) throw AppError.notFound("Job application not found");
    return jobApplicationRepository.updateStatus(id, validated.status as ApplicationStatus);
  },
  async deleteApplication(id: string) {
    const existing = await jobApplicationRepository.findById(id);
    if (!existing) throw AppError.notFound("Job application not found");
    return jobApplicationRepository.delete(id);
  },
};
