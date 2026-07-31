"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Link from "next/link";
import { Group, Plus, Trash2 } from "lucide-react";

import {
  useDeleteTeamMember,
  useTeamMembers,
  useTeamMemberStore,
  teamMemberTableColumns,
} from "@/features/team-member";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminTeamMembersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTeamMemberStore((state) => state.page);
  const setPage = useTeamMemberStore((state) => state.setPage);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const roleFilter = filterValues["role"] === "All" ? undefined : (filterValues["role"] as any);
  const rawVisible = filterValues["isVisible"];
  const visibleFilter =
    rawVisible === "true" ? true :
      rawVisible === "false" ? false :
        undefined;

  const { data, isLoading, error } = useTeamMembers({
    page,
    limit: 10,
    search: searchQuery.trim() !== "" ? searchQuery : undefined,
    role: roleFilter,
    isVisible: visibleFilter,
  });

  const deleteTeamMember = useDeleteTeamMember();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to permanently delete this team member?")) {
      await deleteTeamMember.mutateAsync(id);
    }
  };

  if (error) {
    return <StateScreen state="error" title="Unable to load team members" compact />;
  }

  const members = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const filters: DataTableFilterConfig[] = [
    {
      key: "isVisible",
      placeholder: "Visibility",
      options: [
        { label: "Visible", value: "true" },
        { label: "Hidden", value: "false" },
      ],
    },
    {
      key: "role",
      placeholder: "Role",
      options: [
        { label: "Lead", value: "LEAD" },
        { label: "Member", value: "MEMBER" },
        { label: "Intern", value: "INTERN" },
        { label: "Advisor", value: "ADVISOR" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Group}
        title={<I18n>Team Members</I18n>}
        description={<I18n>Manage team assignments, roles, visibility, and ordering.</I18n>}
        actions={
          <Link href={`/${locale}/admin/team-members/create`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </Link>
        }
      />

      <DataTableEngine
        columns={teamMemberTableColumns}
        data={members}
        searchKey="search"
        searchPlaceholder="Search by name..."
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
        onView={(item) => router.push(`/${locale}/admin/team-members/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/team-members/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
        bulkActions={[
          {
            label: "Delete Selected",
            variant: "destructive",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            onClick: async (selected) => {
              if (confirm(`Delete ${selected.length} selected team members?`)) {
                await Promise.all(selected.map((item) => deleteTeamMember.mutateAsync(item.id)));
              }
            },
          },
        ]}
      />
    </div>
  );
}
