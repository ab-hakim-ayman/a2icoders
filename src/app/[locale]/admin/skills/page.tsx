"use client";

import { Button } from "@/components/ui/button";
import { useDeleteSkill, useSkills, useSkillStore } from "@/features/skill";
import { createSkillColumns } from "@/features/skill";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Gauge, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function SkillsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useSkillStore((state) => state.page);
  const setPage = useSkillStore((state) => state.setPage);
  const { data, isLoading, error } = useSkills({
    page,
    limit: 10,
  });

  const [searchValue, setSearchValue] = useState("");

  const deleteSkill = useDeleteSkill();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this skill.")) {
      await deleteSkill.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading skills" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load skills" compact />;
  }

  const skills = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createSkillColumns({
    onView: (id) => router.push(`/${locale}/admin/skills/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/skills/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Gauge}
        title={
          <>
            <I18n>Skills</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage technical capabilities, ordering, and publishing state.</I18n>
          </>
        }
        actions={
          <>
            <Button
              onClick={() => router.push(`/${locale}/admin/skills/create`)}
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
        data={skills}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="minimal"
          size="sm"
        />
      )}
    </div>
  );
}
