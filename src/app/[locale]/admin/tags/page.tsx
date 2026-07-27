"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteTag, useTags } from "@/features/tag";
import { createTagColumns } from "@/features/tag";
import { useTagStore } from "@/features/tag";
import { StateScreen } from "@/shared/components/StateScreen";
import { Pagination } from "@/shared/components";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Plus, Tags } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function TagsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTagStore((state) => state.page);
  const setPage = useTagStore((state) => state.setPage);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [searchValue, setSearchValue] = useState("");

  const { data, isLoading, error } = useTags({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
  });
  const deleteTag = useDeleteTag();

  const handleDelete = async (id: string) => {
    if (confirm("Confirm Delete")) await deleteTag.mutateAsync(id);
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
    locale,
    onView: (id) => router.push(`/${locale}/admin/tags/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/tags/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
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
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={tags}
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
