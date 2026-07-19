import { apiClient } from "@/shared/lib";
import { CreateSiteInfoPayload, SiteInfoQueryParams, SiteInfoRecord, UpdateSiteInfoPayload } from "../types/site-info.types";

export const siteInfoApi = {
  getPublic: () => apiClient.get<SiteInfoRecord | null>("/api/public/site-info"),

  getAll: (params?: SiteInfoQueryParams) =>
    apiClient.paginated<SiteInfoRecord>("/api/admin/site-infos", params),

  getById: (id: string) => apiClient.get<SiteInfoRecord>(`/api/admin/site-infos/${id}`),
  getAdmin: () => apiClient.get<SiteInfoRecord | null>("/api/admin/site-info"),

  create: (data: CreateSiteInfoPayload) =>
    apiClient.post<SiteInfoRecord>("/api/admin/site-infos", data),

  update: (id: string, data: UpdateSiteInfoPayload) =>
    apiClient.patch<SiteInfoRecord>(`/api/admin/site-infos/${id}`, data),
  save: (data: CreateSiteInfoPayload) =>
    apiClient.put<SiteInfoRecord>("/api/admin/site-info", data),

  delete: (id: string) => apiClient.delete<{ deleted: boolean }>(`/api/admin/site-infos/${id}`),
};
