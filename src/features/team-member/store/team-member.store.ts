"use client";
import { create } from "zustand";
export type TeamMemberStatusFilter = "" | "DRAFT" | "PUBLISHED" | "ARCHIVED";
type TeamMemberStoreState = {
  page: number;
  statusFilter: TeamMemberStatusFilter;
  setPage: (page: number) => void;
  setStatusFilter: (statusFilter: TeamMemberStatusFilter) => void;
  [key: string]: any;
};

const initialState = {
  page: 1,
  statusFilter: "" as TeamMemberStatusFilter,
};
export const useTeamMemberStore = create<TeamMemberStoreState>((set) => ({
  ...initialState,
  setPage: (page) => set({ page }),
  setStatusFilter: (statusFilter) => set({ statusFilter, page: 1 }),
  reset: () => set({ page: 1 } as any),
}));
