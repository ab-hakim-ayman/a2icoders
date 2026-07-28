"use client";

import { Button } from "@/components/ui/button";
import { useAbouts, useDeleteAbout } from "@/features/about";
import { createAboutColumns } from "@/features/about";
import { StateScreen } from "@/shared/components/StateScreen";
import { Pagination } from "@/shared/components";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { FileText, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAboutStore } from "@/features/about";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminAboutsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useAboutStore((state) => state.page);
  const setPage = useAboutStore((state) => state.setPage);

  const { data, isLoading, error } = useAbouts({ page, limit: 10 });
  const [searchValue, setSearchValue] = useState("");

  const deleteAbout = useDeleteAbout();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this about record.")) {
      await deleteAbout.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading about records" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load about records" compact />;
  }

  const records = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createAboutColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/abouts/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/abouts/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FileText}
        title={<I18n>About Us</I18n>}
        description={<I18n>Manage your company's core about information.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/abouts/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-end gap-3">
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={records}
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
