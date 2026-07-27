"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useCareers, useDeleteCareer } from "@/features/career";
import { createCareerColumns } from "@/features/career";
import { useCareerStore } from "@/features/career";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { BriefcaseBusiness, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminCareersPage() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const locale = useLocale();
  const page = useCareerStore((state) => state.page);
  const statusFilter = useCareerStore((state) => state.statusFilter);
  const type = useCareerStore((state) => state.type);
  const setPage = useCareerStore((state) => state.setPage);
  const setStatusFilter = useCareerStore((state) => state.setStatusFilter);
  const setType = useCareerStore((state) => state.setType);

  const { data, isLoading, error } = useCareers({
    page,
    limit: 10,
    type: type || undefined,
    status:
      statusFilter === "active" ? "PUBLISHED" : statusFilter === "inactive" ? "DRAFT" : undefined,
  });

  const deleteCareer = useDeleteCareer();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this career.")) {
      await deleteCareer.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading careers" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load careers" compact />;
  }

  const careers = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createCareerColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/careers/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/careers/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BriefcaseBusiness}
        title={
          <>
            <I18n>Careers</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage job openings, hiring pipeline, and application tracking.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/careers/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-48">
            <Select
              value={type || "ALL"}
              onValueChange={(value) => setType(value === "ALL" ? "" : (value as any))}
              options={[
                { label: "All Types", value: "ALL" },
                { label: "Full Time", value: "FULL_TIME" },
                { label: "Part Time", value: "PART_TIME" },
                { label: "Contract", value: "CONTRACT" },
                { label: "Remote", value: "REMOTE" },
                { label: "Internship", value: "INTERNSHIP" },
              ]}
              placeholder="All Types"
            />
          </div>

          <div className="relative w-full sm:w-48">
            <Select
              value={statusFilter || "ALL"}
              onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value as any))}
              options={[
                { label: "All Status", value: "ALL" },
                { label: "Active", value: "active" },
                { label: "Inactive", value: "inactive" },
              ]}
              placeholder="All Status"
            />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={careers}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="classic"
          size="sm"
        />
      )}
    </div>
  );
}
