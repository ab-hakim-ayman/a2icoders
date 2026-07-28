"use client";

import { Button } from "@/components/ui/button";
import { useDeleteIndustry, useIndustries } from "@/features/industry";
import { createIndustryColumns } from "@/features/industry";
import { useIndustryStore } from "@/features/industry";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Factory, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminIndustriesPage() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const locale = useLocale();
  const page = useIndustryStore((state) => state.page);
  const statusFilter = useIndustryStore((state) => state.page) as unknown as string;
  const setPage = useIndustryStore((state) => state.setPage);

  const { data, isLoading, error } = useIndustries({ page, limit: 10 });

  const deleteIndustry = useDeleteIndustry();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure? This will permanently delete this industry.")) {
      deleteIndustry.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading industries" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load industries" compact />;
  }

  const industries = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createIndustryColumns({
    onView: (id) => router.push(`/${locale}/admin/industries/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/industries/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Factory}
        title={
          <>
            <I18n>Industries</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage supported industries and sectors.</I18n>
          </>
        }
        actions={
          <>
            <Button
              onClick={() => router.push(`/${locale}/admin/industries/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3"></div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>
      <UniversalDataTable
        columns={columns}
        data={industries}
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
