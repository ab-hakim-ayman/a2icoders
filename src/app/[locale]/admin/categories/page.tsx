"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useCategories, useDeleteCategory } from "@/features/category";
import { createCategoryColumns } from "@/features/category";
import { useCategoryStore } from "@/features/category";
import { CategoryScope } from "@/shared/types/enums";
import { StateScreen } from "@/shared/components/StateScreen";
import { Pagination } from "@/shared/components";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { FolderTree, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CategoriesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useCategoryStore((state) => state.page);
  const setPage = useCategoryStore((state) => state.setPage);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [scopeFilter, setScopeFilter] = useState<string>("");
  const [searchValue, setSearchValue] = useState("");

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

  const columns = createCategoryColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/categories/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/categories/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={statusFilter || "all"}
            onValueChange={(value) =>
              setStatusFilter(value === "all" || value === null ? "" : value)
            }
            options={[
              { label: "All Status", value: "all" },
              { label: "Draft", value: "DRAFT" },
              { label: "Published", value: "PUBLISHED" },
              { label: "Archived", value: "ARCHIVED" },
            ]}
            placeholder="All Status"
          />
          <Select value={scopeFilter} onValueChange={(value) => setScopeFilter(value ?? "")} options={[
            { label: "All Scopes", value: "" },
            { label: "Blog", value: "BLOG" },
            { label: "Project", value: "PROJECT" },
            { label: "Service", value: "SERVICE" },
            { label: "Case Study", value: "CASE_STUDY" },
            { label: "Technology", value: "TECHNOLOGY" },
            { label: "Skill", value: "SKILL" },
            { label: "FAQ", value: "FAQ" },
          ]} placeholder="All Scopes" />
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={categories}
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
