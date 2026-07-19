import { Status } from "@/shared/types/enums";
import type { z } from "zod";
import type { AccountStatus, AuditUserSummary, UserRole } from "@/shared/types";
import type {
  CreateTeamSchema,
  UpdateTeamSchema,
  TeamQuerySchema,
  TeamTypeValue,
} from "../schemas/team.schema";

export type TeamType = TeamTypeValue;

export interface TeamMemberUserProfileSummary {
  fullName: string | null;
  headline: string | null;
  avatar: string | null;
  designation: string | null;
  bio: string | null;
  department?: string | null;
}

export interface TeamMemberUserSummary {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  phone: string | null;
  role: UserRole;
  status: AccountStatus;
  isVerified: boolean;
  profile: TeamMemberUserProfileSummary | null;
}

export interface TeamMemberSummary {
  id: string;
  teamId: string;
  userId: string;
  role: "LEAD" | "MEMBER" | "INTERN" | "ADVISOR";
  order: number;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
  user: TeamMemberUserSummary;
}

export type CreateTeamPayload = z.infer<typeof CreateTeamSchema> & {
  heroImageAlt?: string | null;
  ogImageAlt?: string | null;
};

export type UpdateTeamPayload = z.infer<typeof UpdateTeamSchema> & {
  heroImageAlt?: string | null;
  ogImageAlt?: string | null;
};

export type TeamQueryValidated = z.infer<typeof TeamQuerySchema>;

export interface TeamQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  type?: TeamType;
  status?: Status;
}

export type PublicTeamQueryParams = { limit?: number };

export interface Team {
  id: string;
  title: string;
  slug: string;
  shortDesc: string | null;
  contentJson: unknown | null;
  heroImage: string | null;
  ogImage: string | null;
  type: TeamType;
  order: number;
  status: Status;
  publishedAt: Date | null;
  archivedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  members?: TeamMemberSummary[];
  _count?: { members: number };
  createdById: string | null;
  updatedById: string | null;
  createdBy?: AuditUserSummary | null;
  updatedBy?: AuditUserSummary | null;
}
