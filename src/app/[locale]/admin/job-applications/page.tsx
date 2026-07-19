"use client";

import { useCareers, useJobApplications } from "@/features/career";
import { useJobApplicationStore } from "@/features/career";
import { Pagination, Select, StateScreen } from "@/shared/components";
import { Link } from "@/shared/i18n";
import { Eye, Filter, Inbox, PencilLine, Search, Trash2 } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminJobApplicationsPage() {
  const page = useJobApplicationStore((state) => state.page);
  const search = useJobApplicationStore((state) => state.search);
  const careerId = useJobApplicationStore((state) => state.careerId);
  const statusFilter = useJobApplicationStore((state) => state.statusFilter);
  const setPage = useJobApplicationStore((state) => state.setPage);
  const setSearch = useJobApplicationStore((state) => state.setSearch);
  const setCareerId = useJobApplicationStore((state) => state.setCareerId);
  const setStatusFilter = useJobApplicationStore((state) => state.setStatusFilter);
  const { data: careersData } = useCareers({ page: 1, limit: 100 });
  const { data, isLoading, error } = useJobApplications({
    page,
    limit: 10,
    search,
    careerId: careerId || undefined,
    status: statusFilter || undefined,
  });

  if (isLoading) {
    return <StateScreen state="loading" title="Loading job applications" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load job applications" compact />;
  }

  const applications = data?.data?.data || [];
  const pagination = data?.data?.pagination;
  const careers = careersData?.data?.data || [];

  return (
    <div className="ui-admin-page ui-reveal-up">
      <div className="ui-admin-container">
        <AdminPageHeader
          icon={Inbox}
          eyebrow={<I18n>Recruitment</I18n>}
          title={<I18n>Job Applications</I18n>}
          description={
            <I18n>Review and manage candidate applications across all active careers.</I18n>
          }
        />

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-12">
          <label className="relative min-w-0 md:col-span-2 xl:col-span-5">
            <Search className="ui-field-icon" />
            <input
              className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 block w-full rounded-xl border px-4 py-3 pl-11 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Search applications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <div className="relative min-w-0 xl:col-span-3">
            <Filter className="ui-field-icon" />
            <Select
              value={statusFilter}
              onValueChange={(value) =>
                setStatusFilter(
                  value as "" | "PENDING" | "REVIEWED" | "SHORTLISTED" | "REJECTED" | "HIRED"
                )
              }
              options={[
                { value: "", label: "All" },
                { value: "PENDING", label: "Pending" },
                { value: "REVIEWED", label: "Reviewed" },
                { value: "SHORTLISTED", label: "Shortlisted" },
                { value: "REJECTED", label: "Rejected" },
                { value: "HIRED", label: "Hired" },
              ]}
              className="w-full pl-11"
              ariaLabel="Filter job applications by status"
            />
          </div>
          <div className="relative min-w-0 xl:col-span-4">
            <Select
              value={careerId}
              onValueChange={(val) => setCareerId(val || "")}
              options={[
                { value: "", label: "All" },
                ...careers.map((career) => ({
                  value: career.id,
                  label: career.title,
                })),
              ]}
              className="w-full"
              ariaLabel="Filter job applications by career"
            />
          </div>
        </div>

        <div className="border-border/80 bg-surface-elevated ui-card-hover mt-6 overflow-hidden rounded-none sm:rounded-lg border">
          <div className="border-border/80 text-muted-foreground grid grid-cols-12 gap-4 border-b px-5 py-4 text-xs font-semibold tracking-[0.18em] uppercase">
            <div className="col-span-4">
              <I18n>Applicant</I18n>
            </div>
            <div className="col-span-3">
              <I18n>Career</I18n>
            </div>
            <div className="col-span-2">
              <I18n>Status</I18n>
            </div>
            <div className="col-span-3 text-right">
              <I18n>Actions</I18n>
            </div>
          </div>
          <div className="divide-border/80 divide-y">
            {applications.map((application) => (
              <div
                key={application.id}
                className="text-muted-foreground grid grid-cols-12 gap-4 px-5 py-4 text-sm"
              >
                <div className="text-foreground col-span-4 font-medium">{application.name}</div>
                <div className="text-muted-foreground col-span-3">
                  {application.career?.title || "N/A"}
                </div>
                <div className="col-span-2">
                  <span
                    className={
                      application.status === "HIRED"
                        ? "bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-2.5 px-3 py-1 text-xs font-medium"
                        : application.status === "REJECTED"
                          ? "bg-destructive/10 text-destructive border-destructive/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
                          : "bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                    }
                  >
                    {application.status}
                  </span>
                </div>
                <div className="col-span-3 flex justify-end gap-2">
                  <Link
                    href={"/admin/job-applications/" + application.id}
                    className="border-border/80 bg-surface-elevated text-foreground ui-card-hover inline-flex items-center justify-center rounded-full border px-3 py-2.5 text-xs font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={"/admin/job-applications/" + application.id}
                    className="border-border bg-surface-elevated text-foreground hover:bg-muted inline-flex items-center justify-center rounded-full border px-3 py-2 py-2.5 text-sm text-xs font-medium shadow-xs transition-colors disabled:pointer-events-none disabled:opacity-50"
                  >
                    <PencilLine className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    className="bg-destructive/10 border-destructive/20 text-destructive hover:bg-destructive/20 ui-card-hover inline-flex items-center justify-center rounded-full border px-3 py-2.5 text-xs font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50"
                    disabled
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {applications.length === 0 && (
              <div className="text-muted-foreground px-5 py-10 text-center text-sm">
                <>
                  <I18n>Error</I18n>
                </>
              </div>
            )}
          </div>
        </div>

        {pagination && pagination.totalPages > 1 && (
          <div className="mt-6">
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </div>
  );
}
