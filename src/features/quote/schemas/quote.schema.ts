import I18n from "@/shared/components/I18n";
import { Status } from "@/shared/types/enums";

import { z } from "zod";
import { LEADERSHIP_QUOTE_TYPES } from "@/shared/types";
const emptyStringToNull = (value: unknown) => {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
};
export const QuoteSchema = z.object({
  title: z.preprocess(emptyStringToNull, z.string().trim().max(120).nullable().optional()),
  quote: z.string().trim().min(20).max(2000),
  authorProfileId: z.string().trim().min(1, "Select a registered company profile"),
  authorName: z.string().trim().min(1, "Author name is required").max(120),
  authorDesignation: z.preprocess(
    emptyStringToNull,
    z.string().trim().max(120).nullable().optional()
  ),
  authorCompany: z.preprocess(emptyStringToNull, z.string().trim().max(120).nullable().optional()),
  authorPhoto: z.preprocess(emptyStringToNull, z.string().trim().nullable().optional()),
  type: z.enum(LEADERSHIP_QUOTE_TYPES).default("LEADERSHIP"),
  isFeatured: z.boolean().default(false),
  status: z.nativeEnum(Status).default(Status.DRAFT),

  order: z.coerce.number().int().min(0).default(0),

  authorPhotoAlt: z.string().max(500).optional().nullable(),
});
export const QuoteQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sort: z
    .enum(["createdAt_desc", "createdAt_asc", "order_asc", "order_desc", "quote_asc", "quote_desc"])
    .default("order_asc"),
  type: z.enum(LEADERSHIP_QUOTE_TYPES).optional(),
  status: z.nativeEnum(Status).optional(),
  isFeatured: z.preprocess(
    (val) => (val === "true" ? true : val === "false" ? false : undefined),
    z.boolean().optional()
  ),
});
export const QuoteReorderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        order: z.coerce.number().int().min(0),
      })
    )
    .min(1),
});
export type QuoteSchemaType = z.infer<typeof QuoteSchema>;
export type QuoteQuerySchemaType = z.infer<typeof QuoteQuerySchema>;
export type QuoteReorderSchemaType = z.infer<typeof QuoteReorderSchema>;
