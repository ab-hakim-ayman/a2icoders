"use client";

import { Button } from "@/components/ui/button";
import { useDeleteGallery, useGalleries } from "@/features/gallery";
import { galleryTableColumns } from "@/features/gallery";
import { useGalleryStore } from "@/features/gallery";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Images, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminGalleriesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useGalleryStore((state) => state.page);
  const setPage = useGalleryStore((state) => state.setPage);

  const { data, isLoading, error } = useGalleries({ page, limit: 10 });

  const deleteGallery = useDeleteGallery();

  const handleDelete = (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this gallery.")) {
      deleteGallery.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading galleries" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load galleries" compact />;
  }

  const galleries = data?.data?.data || [];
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
        icon={Images}
        title={<I18n>Galleries</I18n>}
        description={<I18n>Manage visual collections and the stories behind each gallery.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/galleries/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={galleryTableColumns}
        data={galleries}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/galleries/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/galleries/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
