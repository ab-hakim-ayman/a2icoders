"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { usePublishedTeams } from "@/features/team";
import { useDeleteTeamMember, useTeamMembers } from "@/features/team-member";
import { createTeamMemberColumns } from "@/features/team-member";
import { useTeamMemberStore } from "@/features/team-member";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Filter, Group, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminTeamMembersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTeamMemberStore((state) => state.page);
  const statusFilter = useTeamMemberStore((state) => state.statusFilter);
  const setPage = useTeamMemberStore((state) => state.setPage);
  const setStatusFilter = useTeamMemberStore((state) => state.setStatusFilter);

  const [teamId, setTeamId] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const { data: teamsData } = usePublishedTeams({ limit: 100 });
  const isVisibleFilter =
    statusFilter === "PUBLISHED"
      ? true
      : statusFilter === "DRAFT" || statusFilter === "ARCHIVED"
        ? false
        : undefined;

  const { data, isLoading, error } = useTeamMembers({
    page,
    limit: 10,
    teamId: teamId || undefined,
    isVisible: isVisibleFilter,
  });

  const deleteTeamMember = useDeleteTeamMember();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to permanently delete this team member?")) {
      await deleteTeamMember.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading team members" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load team members" compact />;
  }

  const members = data?.data?.data || [];
  const pagination = data?.data?.pagination;
  const teams = teamsData?.data || [];

  const columns = createTeamMemberColumns({
    onView: (id) => router.push(`/${locale}/admin/team-members/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/team-members/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Group}
        title={
          <>
            <I18n>Team Members</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage team assignments, roles, visibility, and ordering.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/team-members/create`)}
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
                { label: "Draft", value: "DRAFT" },
                { label: "Published", value: "PUBLISHED" },
                { label: "Archived", value: "ARCHIVED" },
              ]}
              placeholder="All Status"
            />
          </div>

          <div className="relative flex w-full items-center sm:w-48">
            <Select
              value={teamId || "ALL"}
              onValueChange={(value) => setTeamId(value === "ALL" ? "" : (value ?? ""))}
              options={[
                { label: "All Teams", value: "ALL" },
                ...teams.map((team) => ({
                  label: team.title,
                  value: team.id,
                })),
              ]}
              placeholder="All Teams"
            />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by name..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={members}
        searchKey="search"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="brutalist"
          size="sm"
        />
      )}
    </div>
  );
}
