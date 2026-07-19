import I18n from "@/shared/components/I18n";
import { Status, SubscriptionStatus } from "@/shared/types/enums";
import { z } from "zod";

export const SubscribeSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const VerifyUnsubscribeSchema = z.object({
  email: z.string().email("Invalid email address"),
  token: z.string().min(1, "Token is required"),
});

export const UpdateNewsletterSchema = z.object({
  status: z.nativeEnum(SubscriptionStatus).optional(),
});

export const NewsletterQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  sort: z
    .enum(["createdAt_desc", "createdAt_asc", "email_asc", "email_desc"])
    .default("createdAt_desc"),
  status: z.nativeEnum(SubscriptionStatus).optional(),
});

export type SubscribeSchemaType = z.infer<typeof SubscribeSchema>;
export type VerifyUnsubscribeSchemaType = z.infer<typeof VerifyUnsubscribeSchema>;
export type UpdateNewsletterSchemaType = z.infer<typeof UpdateNewsletterSchema>;
export type NewsletterQuerySchemaType = z.infer<typeof NewsletterQuerySchema>;
