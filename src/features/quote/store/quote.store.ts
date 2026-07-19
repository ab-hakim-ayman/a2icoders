"use client";
import { create } from "zustand";
export type QuoteStatusFilter = "" | "DRAFT" | "PUBLISHED" | "ARCHIVED";
type QuoteStoreState = {
  page: number;
  statusFilter: QuoteStatusFilter;
  setPage: (page: number) => void;
  setStatusFilter: (statusFilter: QuoteStatusFilter) => void;
  [key: string]: any;
};

const initialState = {
  page: 1,
  statusFilter: "" as QuoteStatusFilter,
};
export const useQuoteStore = create<QuoteStoreState>((set) => ({
  ...initialState,
  setPage: (page) => set({ page }),
  setStatusFilter: (statusFilter) => set({ statusFilter, page: 1 }),
  reset: () => set({ page: 1 } as any),
}));
