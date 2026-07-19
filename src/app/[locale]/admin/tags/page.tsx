"use client";

import { Button } from "@/components/ui/button";
import { useDeleteTag, useTags } from "@/features/tag";
import { createTagColumns } from "@/features/tag";
import { useTagStore } from "@/features/tag";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Plus, Tags } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function TagsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTagStore((state) => state.page);
  const setPage = useTagStore((state) => state.setPage);

  const { data, isLoading, error } = useTags({ page, limit: 10 });
  const deleteTag = useDeleteTag();

  const handleDelete = async (id: string) => {
    if (confirm("Confirm Archive")) await deleteTag.mutateAsync(id);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading tags" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load tags" compact />;
  }

  const tags = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createTagColumns({
    onView: (id) => router.push(`/${locale}/admin/tags/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/tags/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Tags}
        title={<I18n>Tags</I18n>}
        description={<I18n>Manage content tags for better discovery and filtering.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/tags/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <UniversalDataTable columns={columns} data={tags} searchKey="title" />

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
