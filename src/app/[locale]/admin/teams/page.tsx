"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Link from "next/link";
import { FolderKanban, Plus, Trash2 } from "lucide-react";

import { useDeleteTeam, useTeams, useTeamStore, teamTableColumns } from "@/features/team";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminTeamsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTeamStore((state) => state.page);
  const setPage = useTeamStore((state) => state.setPage);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const statusFilter = filterValues["status"] === "All" ? undefined : (filterValues["status"] as any);
  const typeFilter = filterValues["type"] === "All" ? undefined : (filterValues["type"] as any);

  const { data, isLoading, error } = useTeams({
    page,
    limit: 10,
    search: searchQuery.trim() !== "" ? searchQuery : undefined,
    status: statusFilter,
    type: typeFilter,
  });

  const deleteTeam = useDeleteTeam();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this team.")) {
      await deleteTeam.mutateAsync(id);
    }
  };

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
        { label: "Draft", value: "DRAFT" },
        { label: "Published", value: "PUBLISHED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
    {
      key: "type",
      placeholder: "Type",
      options: [
        { label: "Leadership", value: "LEADERSHIP" },
        { label: "Department", value: "DEPARTMENT" },
        { label: "Project", value: "PROJECT" },
        { label: "Public Group", value: "PUBLIC_GROUP" },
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
          <Link href={`/${locale}/admin/teams/create`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </Link>
        }
      />

      <DataTableEngine
        columns={teamTableColumns}
        data={teams}
        searchKey="title"
        searchPlaceholder="Search by title..."
        searchValue={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setPage(1);
        }}
        filters={filters}
        filterValues={filterValues}
        onFilterChange={(newVals) => {
          setFilterValues(newVals);
          setPage(1);
        }}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/teams/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/teams/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
        bulkActions={[
          {
            label: "Delete Selected",
            variant: "destructive",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            onClick: async (selected) => {
              if (confirm(`Delete ${selected.length} selected teams?`)) {
                await Promise.all(selected.map((item) => deleteTeam.mutateAsync(item.id)));
              }
            },
          },
        ]}
      />
    </div>
  );
}
