"use client";
import { create } from "zustand";
type JobApplicationStatusFilter =
  "" | "PENDING" | "REVIEWED" | "SHORTLISTED" | "REJECTED" | "HIRED";
type JobApplicationStoreState = {
  page: number;
  search: string;
  careerId: string;
  statusFilter: JobApplicationStatusFilter;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  setCareerId: (careerId: string) => void;
  setStatusFilter: (statusFilter: JobApplicationStatusFilter) => void;
  [key: string]: any;
};

const initialState = {
  page: 1,
  search: "",
  careerId: "",
  statusFilter: "" as JobApplicationStatusFilter,
};
export const useJobApplicationStore = create<JobApplicationStoreState>((set) => ({
  ...initialState,
  setPage: (page) => set({ page }),
  setSearch: (search) => set({ search, page: 1 }),
  setCareerId: (careerId) => set({ careerId, page: 1 }),
  setStatusFilter: (statusFilter) => set({ statusFilter, page: 1 }),
  reset: () => set(initialState),
}));
