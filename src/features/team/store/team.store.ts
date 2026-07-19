"use client";
import { create } from "zustand";
export type TeamStatusFilter = "" | "DRAFT" | "PUBLISHED" | "ARCHIVED";
type TeamStoreState = {
  page: number;
  statusFilter: TeamStatusFilter;
  setPage: (page: number) => void;
  setStatusFilter: (statusFilter: TeamStatusFilter) => void;
  [key: string]: any;
};

const initialState = {
  page: 1,
  statusFilter: "" as TeamStatusFilter,
};
export const useTeamStore = create<TeamStoreState>((set) => ({
  ...initialState,
  setPage: (page) => set({ page }),
  setStatusFilter: (statusFilter) => set({ statusFilter, page: 1 }),
  reset: () => set({ page: 1 } as any),
}));
