"use client";

import { Button } from "@/components/ui/button";
import { useDeleteTag, useTags } from "@/features/tag";
import { tagTableColumns } from "@/features/tag";
import { useTagStore } from "@/features/tag";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Plus, Tags } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function TagsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTagStore((state) => state.page);
  const setPage = useTagStore((state) => state.setPage);

  const { data, isLoading, error } = useTags({ page, limit: 10 });

  const deleteTag = useDeleteTag();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Confirm Delete")) await deleteTag.mutateAsync(item.id);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading tags" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load tags" compact />;
  }

  const tags = data?.data?.data || [];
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
      <DataTableEngine
        columns={tagTableColumns}
        data={tags}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/tags/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/tags/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
