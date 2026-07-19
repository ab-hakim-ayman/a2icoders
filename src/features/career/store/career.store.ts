"use client";
import { create } from "zustand";
type CareerStatusFilter = "" | "active" | "inactive";
type CareerTypeFilter = "" | "FULL_TIME" | "PART_TIME" | "CONTRACT" | "REMOTE" | "INTERNSHIP";
type CareerStoreState = {
  page: number;
  search: string;
  type: CareerTypeFilter;
  statusFilter: CareerStatusFilter;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  setType: (type: CareerTypeFilter) => void;
  setStatusFilter: (statusFilter: CareerStatusFilter) => void;
  [key: string]: any;
};

const initialState = {
  page: 1,
  search: "",
  type: "" as CareerTypeFilter,
  statusFilter: "" as CareerStatusFilter,
};
export const useCareerStore = create<CareerStoreState>((set) => ({
  ...initialState,
  setPage: (page) => set({ page }),
  setSearch: (search) => set({ search, page: 1 }),
  setType: (type) => set({ type, page: 1 }),
  setStatusFilter: (statusFilter) => set({ statusFilter, page: 1 }),
  reset: () => set({ page: 1 } as any),
}));
