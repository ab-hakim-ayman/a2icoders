"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { siteInfoApi } from "../api/site-info.api";
import { CreateSiteInfoPayload, SiteInfoQueryParams, UpdateSiteInfoPayload } from "../types/site-info.types";

export const useAdminSiteInfo = () =>
  useQuery({ queryKey: ["site-info", "admin"], queryFn: siteInfoApi.getAdmin });

export const useCreateSiteInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSiteInfoPayload) => siteInfoApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-infos"] });
      queryClient.invalidateQueries({ queryKey: ["site-info"] });
    },
  });
};

export const useDeleteSiteInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => siteInfoApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-infos"] });
      queryClient.invalidateQueries({ queryKey: ["site-info"] });
    },
  });
};

export const usePublicSiteInfo = () =>
  useQuery({
    queryKey: ["site-info", "public"],
    queryFn: siteInfoApi.getPublic,
  });

export const useSaveSiteInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSiteInfoPayload) => siteInfoApi.save(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-infos"] });
      queryClient.invalidateQueries({ queryKey: ["site-info"] });
    },
  });
};

export const useSiteInfo = (id: string) =>
  useQuery({
    queryKey: ["site-infos", id],
    queryFn: () => siteInfoApi.getById(id),
    enabled: !!id,
  });

export const useSiteInfos = (params?: SiteInfoQueryParams) =>
  useQuery({
    queryKey: ["site-infos", params],
    queryFn: () => siteInfoApi.getAll(params),
  });

export const useUpdateSiteInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSiteInfoPayload }) =>
      siteInfoApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["site-infos"] });
      queryClient.invalidateQueries({ queryKey: ["site-infos", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["site-info"] });
    },
  });
};
