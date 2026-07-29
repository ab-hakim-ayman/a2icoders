"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteUser, useUsers } from "@/features/user";
import { userTableColumns } from "@/features/user";
import { useUserStore } from "@/features/user";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { ACCOUNT_STATUSES, USER_ROLES, type AccountStatus, type UserRole } from "@/shared/types";
import { Filter, Plus, UserCog } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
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

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={UserCog}
        title={<I18n>Users</I18n>}
        description={<I18n>Manage access, account status, invitations, and user profiles.</I18n>}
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

      <DataTableEngine
        columns={userTableColumns}
        data={users}
        searchKey="name"
        searchPlaceholder="Search by name..."
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/users/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/users/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
      />
    </div>
  );
}
