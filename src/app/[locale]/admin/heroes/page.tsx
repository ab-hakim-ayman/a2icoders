"use client";

import { Button } from "@/components/ui/button";
import { useDeleteHero, useHeroes } from "@/features/hero";
import { createHeroColumns } from "@/features/hero";
import { useHeroStore } from "@/features/hero";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminHeroesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useHeroStore((state) => state.page);
  const statusFilter = useHeroStore((state) => state.page) as unknown as string;
  const setPage = useHeroStore((state) => state.setPage);

  const { data, isLoading, error } = useHeroes({ page, limit: 10 });

  const [searchValue, setSearchValue] = useState("");

  const deleteHero = useDeleteHero();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure? This will permanently delete this hero.")) {
      deleteHero.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading heroes" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load heroes" compact />;
  }

  const heroes = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createHeroColumns({
    onView: (id) => router.push(`/${locale}/admin/heroes/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/heroes/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Sparkles}
        title={
          <>
            <I18n>Heroes</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage hero sections and landing blocks.</I18n>
          </>
        }
        actions={
          <>
            <Button
              onClick={() => router.push(`/${locale}/admin/heroes/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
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
        data={heroes}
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
