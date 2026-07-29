"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCareers, useJobApplications, useJobApplicationStore } from "@/features/career";
import { StateScreen } from "@/shared/components";
import { Inbox, Trash2, Mail, Phone } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { ColumnConfig } from "@/shared/components/tables/data-table-engine.types";

export default function AdminJobApplicationsPage() {
  const router = useRouter();

  const page = useJobApplicationStore((state) => state.page);
  const careerId = useJobApplicationStore((state) => state.careerId);
  const statusFilter = useJobApplicationStore((state) => state.statusFilter);
  const setPage = useJobApplicationStore((state) => state.setPage);
  const setSearch = useJobApplicationStore((state) => state.setSearch);
  const setCareerId = useJobApplicationStore((state) => state.setCareerId);
  const setStatusFilter = useJobApplicationStore((state) => state.setStatusFilter);

  const [searchValue, setSearchValue] = useState("");

  const { data: careersData } = useCareers({ page: 1, limit: 100 });
  const { data, isLoading, error } = useJobApplications({
    page,
    limit: 10,
    search: searchValue,
    careerId: careerId || undefined,
    status: statusFilter || undefined,
  });

  if (error) {
    return <StateScreen compact state="error" title="Unable to load job applications" />;
  }

  const applications = data?.data?.data || [];
  const pagination = data?.data?.pagination;
  const careers = careersData?.data?.data || [];

  // 🎯 Column configuration for DataTableEngine
  const columns: ColumnConfig<any>[] = [
    {
      key: "name",
      header: "Applicant",
      sortable: true,
      render: (item) => (
        <div className="flex flex-col min-w-[200px]">
          <span className="font-semibold text-foreground text-xs truncate">
            {item.name || item.fullName || "Anonymous Applicant"}
          </span>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground truncate mt-0.5">
            {item.email && (
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3 w-3 shrink-0 opacity-70" />
                {item.email}
              </span>
            )}
            {item.phone && (
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3 w-3 shrink-0 opacity-70" />
                {item.phone}
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "career.title",
      header: "Career Position",
      render: (item) => (
        <span className="text-foreground/90 font-medium text-xs">
          {item.career?.title || "General Application"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      type: "status",
      sortable: true,
    },
    {
      key: "createdAt",
      header: "Applied At",
      type: "datetime",
      sortable: true,
    },
  ];

  return (
    <div className="w-full space-y-6 p-4 sm:p-6 lg:p-8 select-none">
      {/* Top Banner */}
      <AdminPageBanner
        icon={Inbox}
        eyebrow={<I18n>Recruitment</I18n>}
        title={<I18n>Job Applications</I18n>}
        description={
          <I18n>Review and manage candidate applications across all active careers.</I18n>
        }
      />

      {/* 🟢 Reusable DataTableEngine Section */}
      <div className="border border-border/80 bg-card/60 backdrop-blur-md rounded-2xl p-5 shadow-2xs space-y-4">
        <DataTableEngine
          data={applications}
          columns={columns}
          searchKey="name"
          searchPlaceholder="Search by applicant name or email..."
          isLoading={isLoading}
          pageCount={pagination?.totalPages || 1}
          currentPage={pagination?.page || 1}
          onPageChange={(p) => setPage(p)}
          onView={(item) => router.push(`/admin/job-applications/${item.id}`)}
          onEdit={(item) => router.push(`/admin/job-applications/${item.id}`)}
          onDelete={(item) => {
            if (confirm("Are you sure you want to delete this application?")) {
              console.log("Delete application:", item.id);
            }
          }}
          filters={[
            {
              key: "status",
              placeholder: "Status",
              options: [
                { label: "PENDING", value: "PENDING" },
                { label: "REVIEWED", value: "REVIEWED" },
                { label: "SHORTLISTED", value: "SHORTLISTED" },
                { label: "REJECTED", value: "REJECTED" },
                { label: "HIRED", value: "HIRED" },
              ],
            },
            {
              key: "careerId",
              placeholder: "Career Position",
              options: careers.map((career: any) => ({
                label: career.title,
                value: career.id,
              })),
            },
          ]}
          bulkActions={[
            {
              label: "Delete Selected",
              variant: "destructive",
              icon: <Trash2 className="h-3.5 w-3.5" />,
              onClick: (selected) => {
                console.log("Bulk delete selected applications:", selected);
              },
            },
          ]}
        />
      </div>
    </div>
  );
}