"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePublishedTeams } from "@/features/team";
import { useDeleteTeamMember, useTeamMembers } from "@/features/team-member";
import { createTeamMemberColumns } from "@/features/team-member";
import { useTeamMemberStore } from "@/features/team-member";
import { StateScreen } from "@/shared/components/StateScreen";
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
    if (confirm("Are you sure you want to archive this team member?")) {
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
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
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
          <>
            <div className="relative flex w-full items-center sm:w-48">
              <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
              <Select
                value={statusFilter || "ALL"}
                onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value as any))}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl pl-10 shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All Status</I18n>
                  </SelectItem>
                  <SelectItem value="DRAFT" className="cursor-pointer rounded-lg">
                    <I18n>Draft</I18n>
                  </SelectItem>
                  <SelectItem value="PUBLISHED" className="cursor-pointer rounded-lg">
                    <I18n>Published</I18n>
                  </SelectItem>
                  <SelectItem value="ARCHIVED" className="cursor-pointer rounded-lg">
                    <I18n>Archived</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative flex w-full items-center sm:w-48">
              <Select
                value={teamId || "ALL"}
                onValueChange={(value) => setTeamId(value === "ALL" ? "" : (value ?? ""))}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Teams" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All Teams</I18n>
                  </SelectItem>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id} className="cursor-pointer rounded-lg">
                      {team.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={() => router.push(`/${locale}/admin/team-members/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={members} searchKey="search" />

      {pagination && pagination.totalPages > 1 && (
        <div className="border-border/30 flex items-center justify-end border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Previous</I18n>
          </Button>
          <span className="text-muted-foreground mx-4 text-xs font-medium">
            <I18n>Page</I18n> {page} <I18n>of</I18n> {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Next</I18n>
          </Button>
        </div>
      )}
    </div>
  );
}
