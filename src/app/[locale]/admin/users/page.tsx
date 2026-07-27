"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteUser, useUsers } from "@/features/user";
import { createUserColumns } from "@/features/user";
import { useUserStore } from "@/features/user";
import { StateScreen } from "@/shared/components/StateScreen";
import { Pagination } from "@/shared/components";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { ACCOUNT_STATUSES, USER_ROLES, type AccountStatus, type UserRole } from "@/shared/types";
import { Filter, Plus, UserCog } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { enumLabel } from "@/shared/utils/enum-label";

export default function AdminUsersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useUserStore((state) => state.page);
  const search = useUserStore((state) => state.search);
  const sort = useUserStore((state) => state.sort);
  const role = useUserStore((state) => state.role);
  const status = useUserStore((state) => state.status);
  const setPage = useUserStore((state) => state.setPage);
  const setSearch = useUserStore((state) => state.setSearch);
  const setRole = useUserStore((state) => state.setRole);
  const setStatus = useUserStore((state) => state.setStatus);
  const setSort = useUserStore((state) => state.setSort);

  const { data, isLoading, error } = useUsers({
    page,
    limit: 10,
    search: search || undefined,
    sort,
    role: role === "all" ? undefined : (role as UserRole),
    status: status === "all" ? undefined : (status as AccountStatus),
  });

  const [searchValue, setSearchValue] = useState("");

  const deleteUser = useDeleteUser();

  const handleDelete = async (id: string) => {
    if (confirm("Delete this user permanently?")) {
      await deleteUser.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading users" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load users" compact />;
  }

  const users = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createUserColumns({
    onView: (id) => router.push(`/${locale}/admin/users/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/users/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={UserCog}
        title={
          <>
            <I18n>Users</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage access, account status, invitations, and user profiles.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/users/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create / Invite</I18n>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex w-full items-center sm:w-48">
            <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
            <Select
              value={status === "all" ? "ALL" : status}
              onValueChange={(value) => {
                if (value) setStatus(value === "ALL" ? "all" : value);
              }}
              options={[
                { label: "All Status", value: "ALL" },
                ...ACCOUNT_STATUSES.map((s) => ({
                  label: enumLabel(s),
                  value: s,
                })),
              ]}
              placeholder="All Status"
            />
          </div>

          <Select value={role} onValueChange={(value) => value && setRole(value)} options={[
            { label: "All Roles", value: "all" },
            ...USER_ROLES.map((r) => ({
              label: enumLabel(r),
              value: r,
            })),
          ]} placeholder="All Roles" />

          <Select value={sort} onValueChange={(value) => value && setSort(value)} options={[
            { label: "Newest", value: "createdAt_desc" },
            { label: "Oldest", value: "createdAt_asc" },
            { label: "Email A-Z", value: "email_asc" },
            { label: "Email Z-A", value: "email_desc" },
            { label: "Name A-Z", value: "name_asc" },
            { label: "Name Z-A", value: "name_desc" },
            { label: "Role A-Z", value: "role_asc" },
            { label: "Role Z-A", value: "role_desc" },
            { label: "Status A-Z", value: "status_asc" },
            { label: "Status Z-A", value: "status_desc" },
            { label: "Last login recent", value: "lastLoginAt_desc" },
            { label: "Last login oldest", value: "lastLoginAt_asc" },
          ]} />
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by name..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={users}
        searchKey="name"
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
