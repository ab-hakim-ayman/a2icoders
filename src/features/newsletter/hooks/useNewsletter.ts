"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { newsletterApi } from "../api/newsletter.api";
import { apiClient } from "@/shared/lib";
import { NewsletterQueryParams, SubscribePayload, UpdateNewsletterPayload } from "../types/newsletter.types";

export const useDeleteNewsletter = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => newsletterApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["newsletters"] });
    },
  });
};

export const useNewsletter = (id: string) =>
  useQuery({
    queryKey: ["newsletters", id],
    queryFn: () => newsletterApi.getById(id),
    enabled: !!id,
  });

export const useNewsletters = (params?: NewsletterQueryParams) =>
  useQuery({
    queryKey: ["newsletters", params],
    queryFn: () => newsletterApi.getAll(params),
  });

export const useSubscribe = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SubscribePayload) => newsletterApi.subscribe(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["newsletters"] });
    },
  });
};

export const useInitiateUnsubscribe = () => {
  return useMutation({
    mutationFn: (data: SubscribePayload) =>
      apiClient.post("/api/public/newsletters/unsubscribe/initiate", data),
  });
};

export const useVerifyUnsubscribe = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { email: string; token: string }) =>
      apiClient.post("/api/public/newsletters/unsubscribe/verify", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["newsletters"] });
    },
  });
};

export const useUpdateNewsletter = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateNewsletterPayload }) =>
      newsletterApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["newsletters"] });
      queryClient.invalidateQueries({
        queryKey: ["newsletters", variables.id],
      });
    },
  });
};
