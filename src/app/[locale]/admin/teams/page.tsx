"use client";

import { Button } from "@/components/ui/button";
import { useDeleteTeam, useTeams } from "@/features/team";
import { teamTableColumns } from "@/features/team";
import { useTeamStore } from "@/features/team";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { FolderKanban, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminTeamsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTeamStore((state) => state.page);
  const setPage = useTeamStore((state) => state.setPage);

  const { data, isLoading, error } = useTeams({ page, limit: 10 });

  const deleteTeam = useDeleteTeam();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this team.")) {
      await deleteTeam.mutateAsync(item.id);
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

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Published", value: "PUBLISHED" },
        { label: "Draft", value: "DRAFT" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={FolderKanban}
        title={<I18n>Teams</I18n>}
        description={<I18n>Manage teams, departments, and leadership groups.</I18n>}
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
      <DataTableEngine
        columns={teamTableColumns}
        data={teams}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/teams/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/teams/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
