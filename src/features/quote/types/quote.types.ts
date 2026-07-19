import { Status } from "@/shared/types/enums";

import type { z } from "zod";
import type { QuoteSchema, QuoteQuerySchema, QuoteReorderSchema } from "../schemas/quote.schema";
import type { AccountStatus, LeadershipQuoteType, UserRole } from "@/shared/types";
export type QuotePayload = z.infer<typeof QuoteSchema>;
export type QuoteQueryValidated = z.infer<typeof QuoteQuerySchema>;
export type QuoteReorderPayload = z.infer<typeof QuoteReorderSchema>;
export interface QuoteAuthorProfileRecord {
  id: string;
  fullName: string | null;
  headline: string | null;
  designation: string | null;
  avatar: string | null;
  user: {
    id: string;
    email: string;
    name: string | null;
    avatar: string | null;
    role: UserRole;
    status: AccountStatus;
  };
}
export interface QuoteCreatorRecord {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  role: UserRole;
  status: AccountStatus;
}
export interface QuoteRecord {
  id: string;
  title: string | null;
  quote: string;
  authorProfileId: string | null;
  authorName: string;
  authorDesignation: string | null;
  authorCompany: string | null;
  authorPhoto: string | null;
  authorProfile: QuoteAuthorProfileRecord | null;
  createdById: string | null;
  updatedById: string | null;
  createdBy: QuoteCreatorRecord | null;
  updatedBy: QuoteCreatorRecord | null;
  type: LeadershipQuoteType;
  isFeatured: boolean;
  status: Status;
  publishedAt: Date | null;
  archivedAt: Date | null;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
export interface QuoteResolvedPayload {
  title: string | null;
  quote: string;
  authorProfileId: string;
  authorName: string;
  authorDesignation: string | null;
  authorCompany: string | null;
  authorPhoto: string | null;
  createdById: string | null;
  updatedById: string | null;
  type: LeadershipQuoteType;
  isFeatured: boolean;
  status: Status;
  order: number;
}
