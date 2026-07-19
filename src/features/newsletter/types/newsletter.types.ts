import { SubscriptionStatus } from "@/shared/types/enums";

import type { z } from "zod";
import type {
  SubscribeSchema,
  UpdateNewsletterSchema,
  NewsletterQuerySchema,
} from "../schemas/newsletter.schema";

export type SubscribePayload = z.infer<typeof SubscribeSchema>;
export type UpdateNewsletterPayload = z.infer<typeof UpdateNewsletterSchema>;
export type NewsletterQueryParams = Partial<z.input<typeof NewsletterQuerySchema>>;
export type NewsletterQueryValidated = z.infer<typeof NewsletterQuerySchema>;

export interface Newsletter {
  id: string;
  email: string;
  status: SubscriptionStatus;
  unsubscribeToken: string | null;
  unsubscribeTokenExpiresAt: Date | null;
  subscribedAt: Date;
  unsubscribedAt: Date | null;
  archivedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
