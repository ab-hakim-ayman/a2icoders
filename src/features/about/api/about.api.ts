import { apiClient } from "@/shared/lib";
import { About, CreateAboutPayload, UpdateAboutPayload, AboutQueryParams } from "../types/about.types";

export const aboutApi = {
  getPublished: () => apiClient.get<About>("/api/public/abouts"),

  getAll: (params?: AboutQueryParams) => apiClient.paginated<About>("/api/admin/abouts", params),
  getById: (id: string) => apiClient.get<About>(`/api/admin/abouts/${id}`),
  create: (data: CreateAboutPayload) => apiClient.post<About>("/api/admin/abouts", data),
  update: (id: string, data: UpdateAboutPayload) =>
    apiClient.patch<About>(`/api/admin/abouts/${id}`, data),
  delete: (id: string) => apiClient.delete<{ deleted: boolean }>(`/api/admin/abouts/${id}`),
};
