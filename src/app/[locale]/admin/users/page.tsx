"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDeleteUser, useUsers } from "@/features/user";
import { createUserColumns } from "@/features/user";
import { useUserStore } from "@/features/user";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { ACCOUNT_STATUSES, USER_ROLES, type AccountStatus, type UserRole } from "@/shared/types";
import { Filter, Plus, UserCog } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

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
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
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
          <>
            <div className="relative flex w-full items-center sm:w-48">
              <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
              <Select
                value={status === "all" ? "ALL" : status}
                onValueChange={(value) => {
                  if (value) setStatus(value === "ALL" ? "all" : value);
                }}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl pl-10 shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All Status</I18n>
                  </SelectItem>
                  {ACCOUNT_STATUSES.map((s) => (
                    <SelectItem key={s} value={s} className="cursor-pointer rounded-lg">
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Select value={role} onValueChange={(value) => value && setRole(value)}>
              <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl shadow-xs transition-all focus:ring-1 sm:w-40">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                <SelectItem value="all" className="cursor-pointer rounded-lg">
                  <I18n>All Roles</I18n>
                </SelectItem>
                {USER_ROLES.map((r) => (
                  <SelectItem key={r} value={r} className="cursor-pointer rounded-lg">
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sort} onValueChange={(value) => value && setSort(value)}>
              <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl shadow-xs transition-all focus:ring-1 sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                <SelectItem value="createdAt_desc" className="cursor-pointer rounded-lg">
                  <I18n>Newest</I18n>
                </SelectItem>
                <SelectItem value="createdAt_asc" className="cursor-pointer rounded-lg">
                  <I18n>Oldest</I18n>
                </SelectItem>
                <SelectItem value="email_asc" className="cursor-pointer rounded-lg">
                  <I18n>Email A-Z</I18n>
                </SelectItem>
                <SelectItem value="email_desc" className="cursor-pointer rounded-lg">
                  <I18n>Email Z-A</I18n>
                </SelectItem>
                <SelectItem value="name_asc" className="cursor-pointer rounded-lg">
                  <I18n>Name A-Z</I18n>
                </SelectItem>
                <SelectItem value="name_desc" className="cursor-pointer rounded-lg">
                  <I18n>Name Z-A</I18n>
                </SelectItem>
                <SelectItem value="role_asc" className="cursor-pointer rounded-lg">
                  <I18n>Role A-Z</I18n>
                </SelectItem>
                <SelectItem value="role_desc" className="cursor-pointer rounded-lg">
                  <I18n>Role Z-A</I18n>
                </SelectItem>
                <SelectItem value="status_asc" className="cursor-pointer rounded-lg">
                  <I18n>Status A-Z</I18n>
                </SelectItem>
                <SelectItem value="status_desc" className="cursor-pointer rounded-lg">
                  <I18n>Status Z-A</I18n>
                </SelectItem>
                <SelectItem value="lastLoginAt_desc" className="cursor-pointer rounded-lg">
                  <I18n>Last login recent</I18n>
                </SelectItem>
                <SelectItem value="lastLoginAt_asc" className="cursor-pointer rounded-lg">
                  <I18n>Last login oldest</I18n>
                </SelectItem>
              </SelectContent>
            </Select>

            <Button
              onClick={() => router.push(`/${locale}/admin/users/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create / Invite</I18n>
            </Button>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={users} searchKey="name" />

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
