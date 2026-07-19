"use client";
import { create } from "zustand";
export type NewsletterFilter = "all" | "active" | "inactive";
type NewsletterStoreState = {
  page: number;
  filter: NewsletterFilter;
  setPage: (page: number) => void;
  setFilter: (filter: NewsletterFilter) => void;
  [key: string]: any;
};

const initialState = {
  page: 1,
  filter: "all" as NewsletterFilter,
};
export const useNewsletterStore = create<NewsletterStoreState>((set) => ({
  ...initialState,
  setPage: (page) => set({ page }),
  setFilter: (filter) => set({ filter, page: 1 }),
  reset: () => set({ page: 1 } as any),
}));
