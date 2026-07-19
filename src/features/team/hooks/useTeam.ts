"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { teamApi } from "../api/team.api";
import { CreateTeamPayload, PublicTeamQueryParams, TeamQueryParams, UpdateTeamPayload } from "../types/team.types";

export const useCreateTeam = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTeamPayload) => teamApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teams"] }),
  });
};

export const useDeleteTeam = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => teamApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teams"] });
      queryClient.invalidateQueries({ queryKey: ["teams", "published"] });
    },
  });
};

export const usePublishedTeams = (params?: PublicTeamQueryParams) =>
  useQuery({
    queryKey: ["teams", "published", params],
    queryFn: () => teamApi.getPublished(params),
  });

export const useTeam = (id: string) =>
  useQuery({
    queryKey: ["teams", id],
    queryFn: () => teamApi.getById(id),
    enabled: !!id,
  });

export const useTeamBySlug = (slug: string) =>
  useQuery({
    queryKey: ["teams", "slug", slug],
    queryFn: () => teamApi.getBySlug(slug),
    enabled: !!slug,
  });

export const useTeams = (params?: TeamQueryParams) =>
  useQuery({
    queryKey: ["teams", params],
    queryFn: () => teamApi.getAll(params),
  });

export const useUpdateTeam = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTeamPayload }) => teamApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["teams"] });
      queryClient.invalidateQueries({ queryKey: ["teams", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["teams", "slug"] });
      queryClient.invalidateQueries({ queryKey: ["teams", "published"] });
    },
  });
};
