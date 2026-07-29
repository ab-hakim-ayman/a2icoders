"use client";

import { useCategories, useDeleteCategory } from "@/features/category";
import { categoryTableColumns } from "@/features/category";
import { useCategoryStore } from "@/features/category";
import { CategoryScope } from "@/shared/types/enums";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { FolderTree, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import { Button } from "@/components/ui/button";
import React from "react";

export default function CategoriesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useCategoryStore((state) => state.page);
  const setPage = useCategoryStore((state) => state.setPage);
  const [statusFilter, setStatusFilter] = React.useState<string>("");
  const [scopeFilter, setScopeFilter] = React.useState<string>("");

  const { data, isLoading, error } = useCategories({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
    scope: scopeFilter ? (scopeFilter as keyof typeof CategoryScope) : undefined,
  });
  const deleteCategory = useDeleteCategory();

  const handleDelete = async (id: string) => {
    if (confirm("Confirm Delete")) await deleteCategory.mutateAsync(id);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading categories" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load categories" compact />;
  }

  const categories = data?.data?.data || [];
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
    {
      key: "scope",
      placeholder: "Scope",
      options: [
        { label: "Blog", value: "BLOG" },
        { label: "Project", value: "PROJECT" },
        { label: "Service", value: "SERVICE" },
        { label: "Case Study", value: "CASE_STUDY" },
        { label: "Technology", value: "TECHNOLOGY" },
        { label: "Skill", value: "SKILL" },
        { label: "FAQ", value: "FAQ" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={FolderTree}
        title={<I18n>Categories</I18n>}
        description={<I18n>Manage taxonomy and organize your content logically.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/categories/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <DataTableEngine
        columns={categoryTableColumns}
        data={categories}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/categories/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/categories/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
      />
    </div>
  );
}
