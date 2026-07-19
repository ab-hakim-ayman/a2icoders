"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { careerApi } from "../api/career.api";
import { CareerQueryParams, CreateCareerPayload, CreateJobApplicationPayload, PublicCareerQueryParams, UpdateCareerPayload } from "../types/career.types";

export const useCareer = (id: string) =>
  useQuery({
    queryKey: ["careers", id],
    queryFn: () => careerApi.getById(id),
    enabled: !!id,
  });

export const useCareerBySlug = (slug: string) =>
  useQuery({
    queryKey: ["careers", "slug", slug],
    queryFn: () => careerApi.getBySlug(slug),
    enabled: !!slug,
  });

export const useCareers = (params?: CareerQueryParams) =>
  useQuery({
    queryKey: ["careers", params],
    queryFn: () => careerApi.getAll(params),
  });

export const useCreateCareer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateCareerPayload) => careerApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["careers"] }),
  });
};

export const useDeleteCareer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => careerApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["careers"] });
      queryClient.invalidateQueries({ queryKey: ["careers", "published"] });
    },
  });
};

export const useDeleteJobApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => careerApi.deleteApplication(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["job-applications"] }),
  });
};

export const useJobApplication = (id: string) =>
  useQuery({
    queryKey: ["job-applications", id],
    queryFn: () => careerApi.getApplicationById(id),
    enabled: !!id,
  });

export const useJobApplications = (params?: {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  status?: string;
  careerId?: string;
}) =>
  useQuery({
    queryKey: ["job-applications", params],
    queryFn: () => careerApi.getApplications(params),
  });

export const usePublishedCareers = (params?: PublicCareerQueryParams) =>
  useQuery({
    queryKey: ["careers", "published", params],
    queryFn: () => careerApi.getPublished(params),
  });

export const useSubmitJobApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateJobApplicationPayload) => careerApi.submitApplication(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["job-applications"] }),
  });
};

export const useUpdateCareer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCareerPayload }) =>
      careerApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["careers"] });
      queryClient.invalidateQueries({ queryKey: ["careers", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["careers", "slug"] });
      queryClient.invalidateQueries({ queryKey: ["careers", "published"] });
    },
  });
};

export const useUpdateJobApplicationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { status?: string } }) =>
      careerApi.updateApplicationStatus(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["job-applications"] });
      queryClient.invalidateQueries({
        queryKey: ["job-applications", variables.id],
      });
    },
  });
};
