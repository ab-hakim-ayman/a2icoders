"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteSpecialization, useSpecializations } from "@/features/specialization";
import { createSpecializationColumns } from "@/features/specialization";
import { useSpecializationStore } from "@/features/specialization";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Filter, Layers3, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminSpecializationsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useSpecializationStore((state) => state.page);
  const statusFilter = useSpecializationStore((state) => state.statusFilter);
  const setPage = useSpecializationStore((state) => state.setPage);
  const setStatusFilter = useSpecializationStore((state) => state.setStatusFilter);
  const [searchValue, setSearchValue] = useState("");

  const { data, isLoading, error } = useSpecializations({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
  });

  const deleteSpecialization = useDeleteSpecialization();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this specialization.")) {
      await deleteSpecialization.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading specializations" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load specializations" compact />;
  }

  const items = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createSpecializationColumns({
    onView: (id) => router.push(`/${locale}/admin/specializations/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/specializations/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Layers3}
        title={
          <>
            <I18n>Specializations</I18n>
          </>
        }
        description={
          <>
            <I18n>Curate service pillars, icons, supporting copy, and display order.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/specializations/create`)}
            className="ui-button-primary"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex w-full items-center sm:w-48">
            <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
            <Select
              value={statusFilter || "ALL"}
              onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value as any))}
              options={[
                { label: "All Status", value: "ALL" },
                { label: "Draft", value: "DRAFT" },
                { label: "Published", value: "PUBLISHED" },
                { label: "Archived", value: "ARCHIVED" },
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
        data={items}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="gradient-glow"
          size="sm"
        />
      )}
    </div>
  );
}
