"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useDeleteSpecialization, useSpecializations } from "@/features/specialization";
import { specializationTableColumns } from "@/features/specialization";
import { useSpecializationStore } from "@/features/specialization";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Layers3, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminSpecializationsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useSpecializationStore((state) => state.page);
  const statusFilter = useSpecializationStore((state) => state.statusFilter);
  const setPage = useSpecializationStore((state) => state.setPage);
  const setStatusFilter = useSpecializationStore((state) => state.setStatusFilter);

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

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Draft", value: "DRAFT" },
        { label: "Published", value: "PUBLISHED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Layers3}
        title={<I18n>Specializations</I18n>}
        description={
          <I18n>Curate service pillars, icons, supporting copy, and display order.</I18n>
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

      <DataTableEngine
        columns={specializationTableColumns}
        data={items}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/specializations/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/specializations/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
      />
    </div>
  );
}
