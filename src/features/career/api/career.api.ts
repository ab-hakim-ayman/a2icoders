import { apiClient } from "@/shared/lib";
import { Career, CreateCareerPayload, UpdateCareerPayload, CareerQueryParams, PublicCareerQueryParams, JobApplication, CreateJobApplicationPayload } from "../types/career.types";

export const careerApi = {
  getPublished: (params?: PublicCareerQueryParams) =>
    apiClient.get<Career[]>("/api/public/careers", params),

  getAll: (params?: CareerQueryParams) => apiClient.paginated<Career>("/api/admin/careers", params),

  getById: (id: string) => apiClient.get<Career>("/api/admin/careers/" + id),

  getBySlug: (slug: string) => apiClient.get<Career>("/api/public/careers/" + slug),

  create: (data: CreateCareerPayload) => apiClient.post<Career>("/api/admin/careers", data),

  update: (id: string, data: UpdateCareerPayload) =>
    apiClient.patch<Career>("/api/admin/careers/" + id, data),

  delete: (id: string) => apiClient.delete<{ deleted: boolean }>("/api/admin/careers/" + id),
  submitApplication: (data: CreateJobApplicationPayload) =>
    apiClient.post<JobApplication>("/api/public/job-applications", data),
  getApplications: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: string;
    status?: string;
    careerId?: string;
  }) => apiClient.paginated<JobApplication>("/api/admin/job-applications", params),
  getApplicationById: (id: string) =>
    apiClient.get<JobApplication>("/api/admin/job-applications/" + id),
  updateApplicationStatus: (id: string, data: { status?: string }) =>
    apiClient.patch<JobApplication>("/api/admin/job-applications/" + id, data),
  deleteApplication: (id: string) =>
    apiClient.delete<{ deleted: boolean }>("/api/admin/job-applications/" + id),
};
