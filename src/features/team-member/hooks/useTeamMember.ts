"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { teamMemberApi } from "../api/team-member.api";
import { CreateTeamMemberPayload, PublicTeamMemberQueryParams, TeamMemberQueryParams, UpdateTeamMemberPayload } from "../types/team-member.types";

export const useCreateTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTeamMemberPayload) => teamMemberApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["team-members"] }),
  });
};

export const useDeleteTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => teamMemberApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team-members"] });
      queryClient.invalidateQueries({
        queryKey: ["team-members", "published"],
      });
    },
  });
};

export const usePublishedTeamMembers = (params?: PublicTeamMemberQueryParams) =>
  useQuery({
    queryKey: ["team-members", "published", params],
    queryFn: () => teamMemberApi.getPublished(params),
  });

export const useTeamMember = (id: string) =>
  useQuery({
    queryKey: ["team-members", id],
    queryFn: () => teamMemberApi.getById(id),
    enabled: !!id,
  });

export const useTeamMembers = (params?: TeamMemberQueryParams) =>
  useQuery({
    queryKey: ["team-members", params],
    queryFn: () => teamMemberApi.getAll(params),
  });

export const useUpdateTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTeamMemberPayload }) =>
      teamMemberApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["team-members"] });
      queryClient.invalidateQueries({
        queryKey: ["team-members", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["team-members", "published"],
      });
    },
  });
};
