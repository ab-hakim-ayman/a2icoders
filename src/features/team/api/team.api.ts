import { apiClient } from "@/shared/lib";
import { Team, CreateTeamPayload, UpdateTeamPayload, TeamQueryParams, PublicTeamQueryParams } from "../types/team.types";

export const teamApi = {
  getPublished: (params?: PublicTeamQueryParams) =>
    apiClient.get<Team[]>("/api/public/teams", params),

  getAll: (params?: TeamQueryParams) => apiClient.paginated<Team>("/api/admin/teams", params),

  getById: (id: string) => apiClient.get<Team>("/api/admin/teams/" + id),

  getBySlug: (slug: string) => apiClient.get<Team>("/api/public/teams/" + slug),

  create: (data: CreateTeamPayload) => apiClient.post<Team>("/api/admin/teams", data),

  update: (id: string, data: UpdateTeamPayload) =>
    apiClient.patch<Team>("/api/admin/teams/" + id, data),

  delete: (id: string) => apiClient.delete<{ deleted: boolean }>("/api/admin/teams/" + id),
};
