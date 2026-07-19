import type { z } from "zod";
import type { TeamType } from "@/features/team";
import type { AccountStatus, UserRole } from "@/shared/types";
import type {
  CreateTeamMemberSchema,
  UpdateTeamMemberSchema,
  TeamMemberQuerySchema,
  TeamMemberRoleValue,
} from "../schemas/team-member.schema";
export interface TeamSummary {
  id: string;
  title: string;
  slug: string;
  type: TeamType;
  name?: string;
}
export interface TeamMemberProfileSummary {
  fullName: string | null;
  headline: string | null;
  bio: string | null;
  avatar: string | null;
  designation: string | null;
  department: string | null;
  facebookUrl?: string | null;
  experienceYears: number | null;
  skills: Array<{ id: string; title: string; icon: string | null }>;
  githubUrl: string | null;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  isPublic: boolean;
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
  profile: TeamMemberProfileSummary | null;
}
export type CreateTeamMemberPayload = z.infer<typeof CreateTeamMemberSchema>;
export type UpdateTeamMemberPayload = z.infer<typeof UpdateTeamMemberSchema>;
export type TeamMemberQueryValidated = z.infer<typeof TeamMemberQuerySchema>;
export interface TeamMemberQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  isVisible?: boolean;
  teamId?: string;
  role?: TeamMemberRoleValue;
}
export type PublicTeamMemberQueryParams = { limit?: number; teamId?: string };
export interface TeamMember {
  id: string;
  teamId: string;
  userId: string;
  role: TeamMemberRoleValue;
  order: number;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
  team: TeamSummary;
  user: TeamMemberUserSummary;
}
