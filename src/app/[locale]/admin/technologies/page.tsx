"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteTechnology, useTechnologies } from "@/features/technology";
import { createTechnologyColumns } from "@/features/technology";
import { useTechnologyStore } from "@/features/technology";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Cpu, Filter, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function TechnologiesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTechnologyStore((state) => state.page);
  const statusFilter = useTechnologyStore((state) => state.statusFilter);
  const setPage = useTechnologyStore((state) => state.setPage);
  const setStatusFilter = useTechnologyStore((state) => state.setStatusFilter);

  const { data, isLoading, error } = useTechnologies({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
  });

  const [searchValue, setSearchValue] = useState("");

  const deleteTechnology = useDeleteTechnology();

  const handleDelete = async (id: string) => {
    if (confirm("Permanently delete this technology?")) {
      await deleteTechnology.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading technologies" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load technologies" compact />;
  }

  const technologies = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createTechnologyColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/technologies/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/technologies/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Cpu}
        title={
          <>
            <I18n>Technologies</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage tools, stack visibility, proficiency levels, and archive state.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/technologies/create`)}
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
              value={statusFilter || "all"}
              onValueChange={(value) =>
                setStatusFilter((value === "all" || value === null ? "" : value) as any)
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
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={technologies}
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
