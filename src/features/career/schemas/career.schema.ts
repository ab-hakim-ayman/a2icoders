import I18n from "@/shared/components/I18n";
import { Status } from "@/shared/types/enums";
import { JobType, ApplicationStatus } from "@prisma/client";

import { z } from "zod";
import { emptyStringToNull } from "@/shared/utils/schema";

export const CreateCareerSchema = z.object({
  title: z.string().min(2).max(150),
  slug: z
    .string()
    .min(2)
    .max(150)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  location: z.string().min(2).max(200),
  type: z.nativeEnum(JobType).default(JobType.FULL_TIME),
  shortDesc: z.string().max(500).optional().nullable(),
  contentJson: z.any().optional().nullable(),
  salaryRange: z.string().max(200).optional().nullable(),
  status: z.nativeEnum(Status).default(Status.DRAFT),
  isOpen: z.boolean().default(true),
  order: z.coerce.number().int().min(0).default(0),
  applicationDeadline: z.coerce.date().optional().nullable(),
});
export const UpdateCareerSchema = CreateCareerSchema.partial();
export const CareerQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  sort: z
    .enum(["title_asc", "title_desc", "createdAt_desc", "createdAt_asc"])
    .default("createdAt_desc"),
  status: z.nativeEnum(Status).optional(),
  type: z.nativeEnum(JobType).optional(),
});
export const CreateJobApplicationSchema = z.object({
  careerId: z.string().min(1),
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(50).optional().nullable(),
  resumeUrl: z.preprocess(emptyStringToNull, z.string().optional().nullable()),
  coverLetter: z.string().max(5000).optional().nullable(),
});
export const UpdateJobApplicationSchema = z.object({
  status: z.nativeEnum(ApplicationStatus).optional(),
});
export const JobApplicationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  sort: z
    .enum(["createdAt_desc", "createdAt_asc", "name_asc", "name_desc", "status_asc", "status_desc"])
    .default("createdAt_desc"),
  status: z.nativeEnum(ApplicationStatus).optional(),
  careerId: z.string().optional(),
});
export type CreateCareerSchemaType = z.infer<typeof CreateCareerSchema>;
export type UpdateCareerSchemaType = z.infer<typeof UpdateCareerSchema>;
export type CareerQuerySchemaType = z.infer<typeof CareerQuerySchema>;
export type CreateJobApplicationSchemaType = z.infer<typeof CreateJobApplicationSchema>;
export type UpdateJobApplicationSchemaType = z.infer<typeof UpdateJobApplicationSchema>;
export type JobApplicationQuerySchemaType = z.infer<typeof JobApplicationQuerySchema>;
