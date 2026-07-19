"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useDeleteUser,
  useResendUserInvite,
  useUpdateUserRole,
  useUpdateUserStatus,
  useUser,
} from "@/features/user";
import { UserDetail } from "@/features/user";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { ACCOUNT_STATUSES, USER_ROLES, type AccountStatus, type UserRole } from "@/shared/types";
import { ArrowLeft, PencilLine, RefreshCw, Shield, Trash2, UserCog } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, error } = useUser(id);
  const deleteUser = useDeleteUser();
  const resendInvite = useResendUserInvite();
  const updateRole = useUpdateUserRole();
  const updateStatus = useUpdateUserStatus();
  const [role, setRole] = useState<UserRole | "">("");
  const [status, setStatus] = useState<AccountStatus | "">("");

  if (isLoading) {
    return <StateScreen state="loading" title="Loading user details" compact />;
  }

  if (error || !data?.data) {
    return <StateScreen state={error ? "error" : "notFound"} title="User not found" compact />;
  }

  const user = data.data;
  const currentRole = role || user.role;
  const currentStatus = status || user.status;

  const handleDelete = async () => {
    if (!confirm("Delete this user permanently?")) return;
    await deleteUser.mutateAsync(id);
    router.push("/admin/users");
  };

  const handleResend = async () => {
    await resendInvite.mutateAsync(id);
  };

  const handleRoleUpdate = async () => {
    if (!role || role === user.role) return;
    await updateRole.mutateAsync({ id, data: { role: currentRole } });
    setRole("");
  };

  const handleStatusUpdate = async () => {
    if (!status || status === user.status) return;
    await updateStatus.mutateAsync({ id, data: { status: currentStatus } });
    setStatus("");
  };

  const meta = [
    ["Email", user.email],
    ["Phone", user.phone || "N/A"],
    ["Role", user.role],
    ["Status", user.status],
    ["Verified", user.isVerified ? "Yes" : "No"],
    ["Last login", formatDate(user.lastLoginAt)],
    ["Created", formatDate(user.createdAt)],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={UserCog}
        eyebrow={<I18n>User Details</I18n>}
        title={<>{user.name || user.email}</>}

        actions={
          <>
            <Button className="ui-card-hover h-10 rounded-xl px-5 shadow-sm">
              <Link href={`/admin/users/${id}/edit`}>
                <PencilLine className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={handleResend}
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              <I18n>Resend invite</I18n>
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="ui-card-hover h-10 rounded-xl px-4 shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/users">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <UserDetail user={user} />
          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-5">
              <div className="text-muted-foreground border-border/50 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <Shield className="text-primary/70 h-4 w-4" />
                <I18n>Access Controls</I18n>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-muted-foreground block text-sm font-medium">
                    <I18n>Role</I18n>
                  </label>
                  <Select value={currentRole} onValueChange={(value) => setRole(value as UserRole)}>
                    <SelectTrigger className="border-border/70 bg-background/45 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md">
                      {USER_ROLES.map((value) => (
                        <SelectItem key={value} value={value} className="cursor-pointer rounded-lg">
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-muted-foreground block text-sm font-medium">
                    <I18n>Status</I18n>
                  </label>
                  <Select
                    value={currentStatus}
                    onValueChange={(value) => setStatus(value as AccountStatus)}
                  >
                    <SelectTrigger className="border-border/70 bg-background/45 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md">
                      {ACCOUNT_STATUSES.map((value) => (
                        <SelectItem key={value} value={value} className="cursor-pointer rounded-lg">
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  onClick={handleRoleUpdate}
                  disabled={!role || role === user.role || updateRole.isPending}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 shadow-md"
                >
                  <I18n>Update role</I18n>
                </Button>
                <Button
                  variant="outline"
                  onClick={handleStatusUpdate}
                  disabled={!status || status === user.status || updateStatus.isPending}
                  className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-5 shadow-sm"
                >
                  <I18n>Update status</I18n>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-5">
              <h2 className="text-foreground text-lg font-semibold">
                <I18n>Account overview</I18n>
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {meta.map(([label, value]) => (
                  <div key={label} className="border-border/50 bg-muted/50 rounded-none sm:rounded-xl border p-4">
                    <dt className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                      {label}
                    </dt>
                    <dd className="text-foreground mt-2 text-sm font-medium">{value}</dd>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-5">
              <h2 className="text-foreground text-lg font-semibold">
                <I18n>Profile summary</I18n>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {user.profile?.fullName ||
                  user.profile?.headline ||
                  "No profile summary has been added yet."}
              </p>
              <div className="flex gap-3 pt-2">
                <Button className="ui-card-hover h-10 rounded-xl px-5 shadow-sm">
                  <Link href={`/admin/users/${id}/edit`}>
                    <PencilLine className="mr-2 h-4 w-4" />
                    <I18n>Edit user</I18n>
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-5 shadow-sm"
                >
                  <Link href="/admin/users">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    <I18n>Return to list</I18n>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
