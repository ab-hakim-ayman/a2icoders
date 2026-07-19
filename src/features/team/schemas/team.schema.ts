import I18n from "@/shared/components/I18n";
import { Status } from "@/shared/types/enums";

import { z } from "zod";
import { emptyStringToNull } from "@/shared/utils/schema";
export const TEAM_TYPES = ["LEADERSHIP", "DEPARTMENT", "PROJECT", "PUBLIC_GROUP"] as const;
export type TeamTypeValue = (typeof TEAM_TYPES)[number];
export const CreateTeamSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  shortDesc: z.string().trim().max(500).optional().nullable(),
  contentJson: z.any().optional().nullable(),
  heroImage: z.preprocess(emptyStringToNull, z.string().optional().nullable()),
  ogImage: z.preprocess(emptyStringToNull, z.string().optional().nullable()),
  type: z.enum(TEAM_TYPES).default("DEPARTMENT"),
  order: z.coerce.number().int().min(0).default(0),
  status: z.nativeEnum(Status).default(Status.DRAFT),

  heroImageAlt: z.string().max(500).optional().nullable(),
  ogImageAlt: z.string().max(500).optional().nullable(),
});
export const UpdateTeamSchema = CreateTeamSchema.partial();
export const TeamQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  type: z.enum(TEAM_TYPES).optional(),
  sort: z
    .enum([
      "title_asc",
      "title_desc",
      "type_asc",
      "type_desc",
      "order_asc",
      "order_desc",
      "createdAt_desc",
      "createdAt_asc",
    ])
    .default("order_asc"),
  status: z.nativeEnum(Status).optional(),
});
export type CreateTeamSchemaType = z.infer<typeof CreateTeamSchema>;
export type UpdateTeamSchemaType = z.infer<typeof UpdateTeamSchema>;
export type TeamQuerySchemaType = z.infer<typeof TeamQuerySchema>;
