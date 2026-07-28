"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteGallery, useGalleries } from "@/features/gallery";
import { createGalleryColumns } from "@/features/gallery";
import { useGalleryStore } from "@/features/gallery";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Filter, Images, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminGalleriesPage() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const locale = useLocale();
  const page = useGalleryStore((state) => state.page);
  const statusFilter = useGalleryStore((state) => state.statusFilter);
  const setPage = useGalleryStore((state) => state.setPage);
  const setStatusFilter = useGalleryStore((state) => state.setStatusFilter);

  const { data, isLoading, error } = useGalleries({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
  });

  const deleteGallery = useDeleteGallery();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure? This will permanently delete this gallery.")) {
      deleteGallery.mutateAsync(id);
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

  const columns = createGalleryColumns({
    onView: (id) => router.push(`/${locale}/admin/galleries/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/galleries/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Images}
        title={
          <>
            <I18n>Galleries</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage visual collections and the stories behind each gallery.</I18n>
          </>
        }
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex w-full items-center sm:w-48">
            <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
            <Select
              value={statusFilter || "ALL"}
              onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value ?? ""))}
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
        data={galleries}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="glassmorphic"
          size="sm"
        />
      )}
    </div>
  );
}
