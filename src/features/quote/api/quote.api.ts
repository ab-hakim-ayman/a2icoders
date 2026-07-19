import I18n from "@/shared/components/I18n";
import { apiClient } from "@/shared/lib";
import type {
  QuotePayload,
  QuoteQueryValidated,
  QuoteRecord,
  QuoteReorderPayload,
} from "../types/quote.types";
export const quoteApi = {
  getAll: (params?: QuoteQueryValidated) =>
    apiClient.paginated<QuoteRecord>("/api/admin/quotes", params),

  getById: (id: string) => apiClient.get<QuoteRecord>(`/api/admin/quotes/${id}`),

  create: (data: QuotePayload) => apiClient.post<QuoteRecord>("/api/admin/quotes", data),

  update: (id: string, data: Partial<QuotePayload>) =>
    apiClient.patch<QuoteRecord>(`/api/admin/quotes/${id}`, data),

  delete: (id: string) => apiClient.delete<{ deleted: boolean }>(`/api/admin/quotes/${id}`),
  publish: (id: string, status: import("@prisma/client").Status) =>
    apiClient.patch<QuoteRecord>(`/api/admin/quotes/${id}/publish`, {
      status,
    }),
  feature: (id: string, isFeatured: boolean) =>
    apiClient.patch<QuoteRecord>(`/api/admin/quotes/${id}/featured`, {
      isFeatured,
    }),
  reorder: (items: QuoteReorderPayload) =>
    apiClient.patch<{ updated: boolean }>(`/api/admin/quotes/reorder`, items),

  getPublished: () => apiClient.get<QuoteRecord[]>("/api/public/quotes"),
  getFeatured: () => apiClient.get<QuoteRecord[]>("/api/public/quotes/featured"),
};
