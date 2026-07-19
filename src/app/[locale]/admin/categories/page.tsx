"use client";

import { Button } from "@/components/ui/button";
import { useCategories, useDeleteCategory } from "@/features/category";
import { createCategoryColumns } from "@/features/category";
import { useCategoryStore } from "@/features/category";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { FolderTree, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CategoriesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useCategoryStore((state) => state.page);
  const setPage = useCategoryStore((state) => state.setPage);

  const { data, isLoading, error } = useCategories({ page, limit: 10 });
  const deleteCategory = useDeleteCategory();

  const handleDelete = async (id: string) => {
    if (confirm("Confirm Archive")) await deleteCategory.mutateAsync(id);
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
    onView: (id) => router.push(`/${locale}/admin/categories/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/categories/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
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

      <UniversalDataTable columns={columns} data={categories} searchKey="title" />

      {pagination && pagination.totalPages > 1 && (
        <div className="border-border/30 flex items-center justify-end border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Previous</I18n>
          </Button>
          <span className="text-muted-foreground mx-4 text-xs font-medium">
            <I18n>Page</I18n> {page} <I18n>of</I18n> {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Next</I18n>
          </Button>
        </div>
      )}
    </div>
  );
}
