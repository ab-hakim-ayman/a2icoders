"use client";

import { useState, use } from "react";
import { useParams } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/shared/components/Select";
import {
  useDeleteUser,
  useResendUserInvite,
  useUpdateUserRole,
  useUpdateUserStatus,
  useUser,
} from "@/features/user";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { ACCOUNT_STATUSES, USER_ROLES, type AccountStatus, type UserRole } from "@/shared/types";
import {
  ArrowLeft,
  PencilLine,
  RefreshCw,
  Shield,
  Trash2,
  UserCog,
  History,
  BriefcaseBusiness,
  Globe,
  BookOpen,
  Mail,
  Phone,
  BadgeCheck,
  IdCard,
  Calendar,
  Clock,
  ImageIcon,
  ExternalLink,
} from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { enumLabel } from "@/shared/utils/enum-label";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useUser(id);
  const deleteUser = useDeleteUser();
  const resendInvite = useResendUserInvite();
  const updateRole = useUpdateUserRole();
  const updateStatus = useUpdateUserStatus();

  const [role, setRole] = useState<UserRole | "">("");
  const [status, setStatus] = useState<AccountStatus | "">("");

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading user details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load user" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="User not found" compact />;

  const user = data.data;
  const profile = user.profile;
  const currentRole = role || ((user?.role || "USER") as UserRole);
  const currentStatus = status || ((user?.status || "ACTIVE") as AccountStatus);

  const handleDelete = async () => {
    if (!confirm("Delete this user permanently?")) return;
    await deleteUser.mutateAsync(id);
    router.push("/admin/users");
  };

  const handleResend = async () => {
    await resendInvite.mutateAsync(id);
  };

  const handleRoleUpdate = async () => {
    if (!role || role === user?.role) return;
    await updateRole.mutateAsync({ id, data: { role: currentRole } });
    setRole("");
  };

  const handleStatusUpdate = async () => {
    if (!status || status === user?.status) return;
    await updateStatus.mutateAsync({ id, data: { status: currentStatus } });
    setStatus("");
  };

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={UserCog}
        eyebrow={<I18n>User Management</I18n>}
        title={<>{user?.name || user?.email || "User"}</>}
        actions={
          <>
            <Link
              href={`/admin/users/${id}/edit`}
              className={buttonVariants({
                variant: "default",
                className:
                  "ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-5 shadow-sm",
              })}
            >
              <PencilLine className="h-4 w-4" />
              <I18n>Edit User</I18n>
            </Link>
            <Button
              variant="outline"
              onClick={handleResend}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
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
            <Link
              href="/admin/users"
              className={buttonVariants({
                variant: "outline",
                className:
                  "border-border bg-surface-elevated text-foreground ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-4 shadow-sm",
              })}
            >
              <ArrowLeft className="h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <Badge
              className={
                user.status === "ACTIVE"
                  ? "border-green-500/20 bg-green-500/10 text-green-500"
                  : user.status === "INVITED"
                    ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-500"
                    : "bg-muted text-muted-foreground border-border"
              }
            >
              {user.status}
            </Badge>
            <Badge variant="secondary" className="border-border bg-muted/60">
              {user.role}
            </Badge>
            {user.isVerified && (
              <Badge className="border-blue-500/20 bg-blue-500/10 text-blue-500">
                <BadgeCheck className="mr-1 h-3 w-3" /> Verified
              </Badge>
            )}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          {/* Account Info */}
          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="p-6">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <UserCog className="text-primary/70 h-4 w-4" />
                <I18n>Account Information</I18n>
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <IdCard className="h-3 w-3" /> ID
                  </dt>
                  <dd className="text-foreground mt-1 truncate font-mono text-xs" title={user.id}>
                    {user.id}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <Mail className="h-3 w-3" /> Email
                  </dt>
                  <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                    {user.email}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <UserCog className="h-3 w-3" /> Name
                  </dt>
                  <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                    {user.name || "N/A"}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <Phone className="h-3 w-3" /> Phone
                  </dt>
                  <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                    {user.phone || "N/A"}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <Shield className="h-3 w-3" /> Role
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {enumLabel(user.role)}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <Shield className="h-3 w-3" /> Status
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">{user.status}</dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <BadgeCheck className="h-3 w-3" /> Verified
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {user.isVerified ? "Yes" : "No"}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <Clock className="h-3 w-3" /> Last Login
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {formatDate(user.lastLoginAt)}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <Calendar className="h-3 w-3" /> Created
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {formatDate(user.createdAt)}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                  <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                    <Calendar className="h-3 w-3" /> Updated
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {formatDate(user.updatedAt)}
                  </dd>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Information */}
          {profile && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                  <BookOpen className="text-primary/70 h-4 w-4" />
                  <I18n>Profile Information</I18n>
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                      Full Name
                    </dt>
                    <dd className="text-foreground mt-1 text-sm font-semibold">
                      {profile.fullName || "N/A"}
                    </dd>
                  </div>
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                      Headline
                    </dt>
                    <dd className="text-foreground mt-1 text-sm font-semibold">
                      {profile.headline || "N/A"}
                    </dd>
                  </div>
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                      Designation
                    </dt>
                    <dd className="text-foreground mt-1 text-sm font-semibold">
                      {profile.designation || "N/A"}
                    </dd>
                  </div>
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                      Experience Years
                    </dt>
                    <dd className="text-foreground mt-1 text-sm font-semibold">
                      {profile.experienceYears != null ? `${profile.experienceYears} years` : "N/A"}
                    </dd>
                  </div>
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                      Is Public
                    </dt>
                    <dd className="text-foreground mt-1 text-sm font-semibold">
                      {profile.isPublic ? "Yes" : "No"}
                    </dd>
                  </div>
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                      Bio
                    </dt>
                    <dd className="text-muted-foreground mt-1 line-clamp-3 text-sm">
                      {profile.bio || "N/A"}
                    </dd>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Skills */}
          {profile?.skills && profile.skills.length > 0 && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                  <BriefcaseBusiness className="text-primary/70 h-4 w-4" />
                  <I18n>Skills</I18n>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <Badge
                      key={skill.id}
                      variant="secondary"
                      className="border-border bg-muted/60 rounded-full px-3 py-1"
                    >
                      {skill.title}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Social Links */}
          {profile && (profile.githubUrl || profile.linkedinUrl || profile.portfolioUrl) && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                  <Globe className="text-primary/70 h-4 w-4" />
                  <I18n>Social Links</I18n>
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {profile.githubUrl && (
                    <div className="border-border bg-muted/30 flex items-center gap-3 rounded-lg border p-4.5">
                      <FaGithub className="text-muted-foreground h-4 w-4" />
                      <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary truncate text-sm font-semibold hover:underline"
                      >
                        GitHub
                      </a>
                    </div>
                  )}
                  {profile.linkedinUrl && (
                    <div className="border-border bg-muted/30 flex items-center gap-3 rounded-lg border p-4.5">
                      <FaLinkedin className="text-muted-foreground h-4 w-4" />
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary truncate text-sm font-semibold hover:underline"
                      >
                        LinkedIn
                      </a>
                    </div>
                  )}
                  {profile.portfolioUrl && (
                    <div className="border-border bg-muted/30 flex items-center gap-3 rounded-lg border p-4.5">
                      <Globe className="text-muted-foreground h-4 w-4" />
                      <a
                        href={profile.portfolioUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary truncate text-sm font-semibold hover:underline"
                      >
                        Portfolio
                      </a>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Access Controls */}
          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <Shield className="text-primary/70 h-4 w-4" />
                <I18n>Access Controls</I18n>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-muted-foreground block text-sm font-medium">
                    <I18n>Role</I18n>
                  </label>
                  <Select value={currentRole} onValueChange={(value) => setRole(value as UserRole)} options={USER_ROLES.map((v) => ({ label: enumLabel(v), value: v }))} />
                </div>
                <div className="space-y-2">
                  <label className="text-muted-foreground block text-sm font-medium">
                    <I18n>Status</I18n>
                  </label>
                  <Select value={currentStatus} onValueChange={(value) => setStatus(value as AccountStatus)} options={ACCOUNT_STATUSES.map((v) => ({ label: enumLabel(v), value: v }))} />
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <Button
                  onClick={handleRoleUpdate}
                  disabled={!role || role === user?.role}
                  className="bg-primary h-10 rounded-xl px-5 shadow-sm"
                >
                  <I18n>Update role</I18n>
                </Button>
                <Button
                  variant="outline"
                  onClick={handleStatusUpdate}
                  disabled={!status || status === user?.status}
                  className="h-10 rounded-xl px-5 shadow-sm"
                >
                  <I18n>Update status</I18n>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full space-y-6">
          {/* Avatar */}
          {user.avatar && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm backdrop-blur-xs">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <UserCog className="h-3.5 w-3.5" />
                <I18n>Avatar</I18n>
              </div>
              <div className="bg-muted/20 relative flex items-center justify-center p-6">
                <div className="border-background relative h-32 w-32 overflow-hidden rounded-full border-4 shadow-md">
                  <Image
                    src={user.avatar}
                    alt={user.name || "Avatar"}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>
            </Card>
          )}
          {profile?.coverImage && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm backdrop-blur-xs">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Cover Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-32 w-full">
                <Image
                  src={profile.coverImage}
                  alt="Cover"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {/* Activity */}
          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="p-6">
              <div className="text-muted-foreground border-border mb-3 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <History className="text-primary/70 h-4 w-4" />
                <I18n>Activity</I18n>
              </div>
              <div className="space-y-3 text-xs">
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    Last Login
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {formatDate(user?.lastLoginAt)}
                  </span>
                </div>
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    Created At
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {formatDate(user?.createdAt)}
                  </span>
                </div>
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    Updated At
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {formatDate(user?.updatedAt)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
