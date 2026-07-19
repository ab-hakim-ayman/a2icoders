import { apiClient } from "@/shared/lib";
import { TeamMember, CreateTeamMemberPayload, UpdateTeamMemberPayload, TeamMemberQueryParams, PublicTeamMemberQueryParams } from "../types/team-member.types";

export const teamMemberApi = {
  getPublished: (params?: PublicTeamMemberQueryParams) =>
    apiClient.get<TeamMember[]>("/api/public/team-members", params),

  getAll: (params?: TeamMemberQueryParams) =>
    apiClient.paginated<TeamMember>("/api/admin/team-members", params),

  getById: (id: string) => apiClient.get<TeamMember>("/api/admin/team-members/" + id),

  create: (data: CreateTeamMemberPayload) =>
    apiClient.post<TeamMember>("/api/admin/team-members", data),

  update: (id: string, data: UpdateTeamMemberPayload) =>
    apiClient.patch<TeamMember>("/api/admin/team-members/" + id, data),

  delete: (id: string) => apiClient.delete<{ deleted: boolean }>("/api/admin/team-members/" + id),
};
