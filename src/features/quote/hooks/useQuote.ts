"use client";
import I18n from "@/shared/components/I18n";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { quoteApi } from "../api/quote.api";
import type { QuotePayload, QuoteQueryValidated, QuoteReorderPayload } from "../types/quote.types";

export const useCreateQuote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: QuotePayload) => quoteApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });
};

export const useDeleteQuote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => quoteApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });
};

export const useFeaturedQuotes = () =>
  useQuery({
    queryKey: ["quotes", "featured"],
    queryFn: quoteApi.getFeatured,
  });

export const useFeatureQuote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isFeatured }: { id: string; isFeatured: boolean }) =>
      quoteApi.feature(id, isFeatured),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });
};

export const usePublishedQuotes = () =>
  useQuery({
    queryKey: ["quotes", "published"],
    queryFn: quoteApi.getPublished,
  });

export const usePublishQuote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: import("@prisma/client").Status }) =>
      quoteApi.publish(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });
};

export const useQuote = (id: string) =>
  useQuery({
    queryKey: ["quotes", id],
    queryFn: () => quoteApi.getById(id),
    enabled: !!id,
  });

export const useQuotes = (params?: QuoteQueryValidated) =>
  useQuery({
    queryKey: ["quotes", params],
    queryFn: () => quoteApi.getAll(params),
  });

export const useReorderQuotes = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: QuoteReorderPayload) => quoteApi.reorder(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });
};

export const useUpdateQuote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<QuotePayload> }) =>
      quoteApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
      queryClient.invalidateQueries({
        queryKey: ["quotes", variables.id],
      });
    },
  });
};
