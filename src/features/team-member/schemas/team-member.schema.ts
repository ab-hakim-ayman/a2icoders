import I18n from "@/shared/components/I18n";
import { z } from "zod";
export const TEAM_MEMBER_ROLES = ["LEAD", "MEMBER", "INTERN", "ADVISOR"] as const;
export type TeamMemberRoleValue = (typeof TEAM_MEMBER_ROLES)[number];
export const CreateTeamMemberSchema = z.object({
  teamId: z.string().min(1),
  userId: z.string().min(1),
  role: z.enum(TEAM_MEMBER_ROLES).default("MEMBER"),
  order: z.coerce.number().int().min(0).default(0),
  isVisible: z.boolean().default(true),
});
export const UpdateTeamMemberSchema = CreateTeamMemberSchema.partial();
export const TeamMemberQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  teamId: z.string().optional(),
  role: z.enum(TEAM_MEMBER_ROLES).optional(),
  isVisible: z.preprocess(
    (val) => (val === "true" ? true : val === "false" ? false : undefined),
    z.boolean().optional()
  ),
  sort: z
    .enum([
      "order_asc",
      "order_desc",
      "createdAt_desc",
      "createdAt_asc",
      "fullName_asc",
      "fullName_desc",
    ])
    .default("order_asc"),
});
export type CreateTeamMemberSchemaType = z.infer<typeof CreateTeamMemberSchema>;
export type UpdateTeamMemberSchemaType = z.infer<typeof UpdateTeamMemberSchema>;
export type TeamMemberQuerySchemaType = z.infer<typeof TeamMemberQuerySchema>;
