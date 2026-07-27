"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteTeam, useTeams } from "@/features/team";
import { createTeamColumns } from "@/features/team";
import { useTeamStore } from "@/features/team";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Filter, FolderKanban, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminTeamsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTeamStore((state) => state.page);
  const statusFilter = useTeamStore((state) => state.statusFilter);
  const setPage = useTeamStore((state) => state.setPage);
  const setStatusFilter = useTeamStore((state) => state.setStatusFilter);
  const [searchValue, setSearchValue] = useState("");

  const { data, isLoading, error } = useTeams({
    page,
    limit: 10,
    status: statusFilter === "" ? undefined : statusFilter === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
  });

  const deleteTeam = useDeleteTeam();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this team.")) {
      await deleteTeam.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading teams" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load teams" compact />;
  }

  const teams = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createTeamColumns({
    onView: (id) => router.push(`/${locale}/admin/teams/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/teams/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FolderKanban}
        title={
          <>
            <I18n>Teams</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage teams, departments, and leadership groups.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/teams/create`)}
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
              onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value as any))}
              options={[
                { label: "All Status", value: "ALL" },
                { label: "Published", value: "PUBLISHED" },
                { label: "Draft", value: "DRAFT" },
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
        data={teams}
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
