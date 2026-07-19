"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { aboutApi } from "../api/about.api";
import { AboutQueryParams, CreateAboutPayload, UpdateAboutPayload } from "../types/about.types";

export const useAbout = (id: string) =>
  useQuery({
    queryKey: ["abouts", id],
    queryFn: () => aboutApi.getById(id),
    enabled: !!id,
  });

export const useAbouts = (params?: AboutQueryParams) =>
  useQuery({
    queryKey: ["abouts", params],
    queryFn: () => aboutApi.getAll(params),
  });

export const useCreateAbout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateAboutPayload) => aboutApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["abouts"] }),
  });
};

export const useDeleteAbout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => aboutApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["abouts"] }),
  });
};

export const usePublishedAbout = () =>
  useQuery({
    queryKey: ["abouts", "published"],
    queryFn: aboutApi.getPublished,
  });

export const useUpdateAbout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAboutPayload }) =>
      aboutApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["abouts"] });
      queryClient.invalidateQueries({ queryKey: ["abouts", variables.id] });
    },
  });
};
