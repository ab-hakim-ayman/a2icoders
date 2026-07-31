"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Link from "next/link";
import { Inbox, Trash2, Mail, Phone } from "lucide-react";

import {
  useCareers,
  useJobApplications,
  useDeleteJobApplication,
  useJobApplicationStore,
} from "@/features/career";
import { StateScreen } from "@/shared/components";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import {
  DataTableFilterConfig,
  ColumnConfig,
} from "@/shared/components/tables/data-table-engine.types";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import { Button } from "@/components/ui/button";

export default function AdminJobApplicationsPage() {
  const router = useRouter();
  const locale = useLocale();

  const page = useJobApplicationStore((state) => state.page);
  const setPage = useJobApplicationStore((state) => state.setPage);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const statusFilter = filterValues["status"] === "All" ? undefined : (filterValues["status"] as any);
  const careerIdFilter = filterValues["careerId"] === "All" ? undefined : filterValues["careerId"];

  const { data: careersData } = useCareers({ page: 1, limit: 100 });
  const { data, isLoading, error } = useJobApplications({
    page,
    limit: 10,
    search: searchQuery.trim() !== "" ? searchQuery : undefined,
    careerId: careerIdFilter,
    status: statusFilter,
  });

  const deleteJobApplication = useDeleteJobApplication();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this application?")) {
      await deleteJobApplication.mutateAsync(id);
    }
  };

  if (error) {
    return <StateScreen compact state="error" title="Unable to load job applications" />;
  }

  const applications = data?.data?.data || [];
  const pagination = data?.data?.pagination;
  const careers = careersData?.data?.data || [];

  const columns: ColumnConfig<any>[] = [
    {
      key: "name",
      header: "Applicant",
      sortable: true,
      render: (item) => (
        <div className="flex min-w-[200px] flex-col">
          <span className="text-foreground truncate text-xs font-semibold">
            {item.name || item.fullName || "Anonymous Applicant"}
          </span>
          <div className="text-muted-foreground mt-0.5 flex items-center gap-2 truncate text-[11px]">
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
        <span className="text-foreground/90 text-xs font-medium">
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

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Pending", value: "PENDING" },
        { label: "Reviewed", value: "REVIEWED" },
        { label: "Shortlisted", value: "SHORTLISTED" },
        { label: "Rejected", value: "REJECTED" },
        { label: "Hired", value: "HIRED" },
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
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Inbox}
        eyebrow={<I18n>Recruitment</I18n>}
        title={<I18n>Job Applications</I18n>}
        description={
          <I18n>Review and manage candidate applications across all active careers.</I18n>
        }
        actions={
          <Link href={`/${locale}/admin/careers`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md">
              <I18n>Manage Careers</I18n>
            </Button>
          </Link>
        }
      />

      <DataTableEngine
        data={applications}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Search by applicant name or email..."
        searchValue={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setPage(1);
        }}
        filters={filters}
        filterValues={filterValues}
        onFilterChange={(newVals) => {
          setFilterValues(newVals);
          setPage(1);
        }}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/job-applications/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/job-applications/${item.id}`)}
        onDelete={(item) => handleDelete(item.id)}
        bulkActions={[
          {
            label: "Delete Selected",
            variant: "destructive",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            onClick: async (selected) => {
              if (confirm(`Delete ${selected.length} selected applications?`)) {
                await Promise.all(
                  selected.map((item) => deleteJobApplication.mutateAsync(item.id))
                );
              }
            },
          },
        ]}
      />
    </div>
  );
}
