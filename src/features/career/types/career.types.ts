import { Status } from "@/shared/types/enums";

import type { JobType, ApplicationStatus } from "@prisma/client";
import type { z } from "zod";
import type { AuditUserSummary } from "@/shared/types";
import type {
  CreateCareerSchema,
  UpdateCareerSchema,
  CareerQuerySchema,
  CreateJobApplicationSchema,
  UpdateJobApplicationSchema,
} from "../schemas/career.schema";

export interface CareerSummary {
  id: string;
  title: string;
  slug: string;
}
export type CreateCareerPayload = z.infer<typeof CreateCareerSchema>;
export type UpdateCareerPayload = z.infer<typeof UpdateCareerSchema>;
export type CareerQueryValidated = z.infer<typeof CareerQuerySchema>;
export type CreateJobApplicationPayload = z.infer<typeof CreateJobApplicationSchema>;
export type UpdateJobApplicationPayload = z.infer<typeof UpdateJobApplicationSchema>;
export interface CareerQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  status?: string;
  type?: string;
  isOpen?: boolean;
}
export type PublicCareerQueryParams = { limit?: number };

export interface Career {
  id: string;
  title: string;
  slug: string;
  location: string;
  type: JobType;
  shortDesc: string | null;
  contentJson: unknown | null;
  salaryRange: string | null;
  status: Status;
  isOpen: boolean;
  order: number;
  applicationDeadline: Date | null;
  publishedAt: Date | null;
  archivedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  createdById: string | null;
  updatedById: string | null;
  createdBy?: AuditUserSummary | null;
  updatedBy?: AuditUserSummary | null;
}

export interface JobApplication {
  id: string;
  careerId: string;
  name: string;
  email: string;
  phone: string | null;
  resumeUrl: string;
  coverLetter: string | null;
  status: ApplicationStatus;
  reviewedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  career: CareerSummary | null;
}
