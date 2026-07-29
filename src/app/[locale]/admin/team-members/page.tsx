"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { usePublishedTeams } from "@/features/team";
import { useDeleteTeamMember, useTeamMembers } from "@/features/team-member";
import { teamMemberTableColumns } from "@/features/team-member";
import { useTeamMemberStore } from "@/features/team-member";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Filter, Group, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminTeamMembersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTeamMemberStore((state) => state.page);
  const statusFilter = useTeamMemberStore((state) => state.statusFilter);
  const setPage = useTeamMemberStore((state) => state.setPage);
  const setStatusFilter = useTeamMemberStore((state) => state.setStatusFilter);

  const [teamId, setTeamId] = useState("");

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

  const filters: DataTableFilterConfig[] = [
    {
      key: "isVisible",
      placeholder: "Visible",
      options: [
        { label: "Visible", value: "true" },
        { label: "Hidden", value: "false" },
      ],
    },
  ];

  const teamFilterOptions = [
    { label: "All Teams", value: "" },
    ...teams.map((team: { id: string; title: string }) => ({
      label: team.title,
      value: team.id,
    })),
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Group}
        title={<I18n>Team Members</I18n>}
        description={<I18n>Manage team assignments, roles, visibility, and ordering.</I18n>}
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

      <DataTableEngine
        columns={teamMemberTableColumns}
        data={members}
        searchKey="search"
        searchPlaceholder="Search by name..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        headerActions={
          <div className="relative flex w-full items-center sm:w-48">
            <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
            <Select
              value={teamId || ""}
              onValueChange={(value) => setTeamId(value ?? "")}
              options={teamFilterOptions}
              placeholder="All Teams"
            />
          </div>
        }
        onView={(item) => router.push(`/${locale}/admin/team-members/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/team-members/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
      />
    </div>
  );
}
