import { apiClient } from "@/shared/lib";
import { Newsletter, SubscribePayload, UpdateNewsletterPayload, NewsletterQueryParams } from "../types/newsletter.types";

export const newsletterApi = {
  subscribe: (data: SubscribePayload) =>
    apiClient.post<Newsletter>("/api/public/newsletters", data),

  getAll: (params?: NewsletterQueryParams) =>
    apiClient.paginated<Newsletter>("/api/admin/newsletters", params),
  getById: (id: string) => apiClient.get<Newsletter>(`/api/admin/newsletters/${id}`),
  update: (id: string, data: UpdateNewsletterPayload) =>
    apiClient.patch<Newsletter>(`/api/admin/newsletters/${id}`, data),
  delete: (id: string) => apiClient.delete<{ deleted: boolean }>(`/api/admin/newsletters/${id}`),

  unsubscribeByEmail: (email: string) =>
    apiClient.post<{ success: boolean }>(`/api/admin/newsletters/unsubscribe`, {
      email,
    }),
};
