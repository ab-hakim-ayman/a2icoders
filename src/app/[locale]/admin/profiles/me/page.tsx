"use client";

import { useCurrentUser } from "@/features/auth";
import { useMyProfile, ProfileDetail } from "@/features/profile";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link } from "@/shared/i18n";
import { ArrowRight, PencilLine, UserCog, Users, History, Calendar, IdCard } from "lucide-react";
import I18n from "@/shared/components/I18n";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function AdminMyProfilePage() {
  const currentUserQuery = useCurrentUser();
  const myProfileQuery = useMyProfile();

  const account = currentUserQuery.data?.data?.user;
  const profile = myProfileQuery.data?.data;

  if (
    currentUserQuery.isLoading ||
    myProfileQuery.isLoading ||
    currentUserQuery.isPending ||
    myProfileQuery.isPending
  )
    return <StateScreen state="loading" title="Loading profile workspace" compact />;

  if (!account || !profile)
    return <StateScreen state="notFound" title="Profile not found" compact />;

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={UserCog}
        eyebrow={<I18n>People</I18n>}
        title={<I18n>My Profile</I18n>}
        description={
          <I18n>
            Review the profile record that powers your public team presence and internal account
            identity.
          </I18n>
        }
        badges={
          <>
            <StatusBadge status={account.status} />
            <span className="bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
              {account.role}
            </span>
            <span className="bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
              {account.isVerified ? "Verified" : "Unverified"}
            </span>
          </>
        }
        actions={
          <>
            <Link
              href="/admin/profiles"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium shadow-sm sm:w-auto"
            >
              <Users className="text-muted-foreground h-4 w-4" />
              <I18n>Profile directory</I18n>
            </Link>
            <Link
              href="/admin/profiles/me/edit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-xs transition-all hover:-translate-y-0.5 sm:w-auto"
            >
              <PencilLine className="h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium shadow-sm sm:w-auto"
            >
              <ArrowRight className="text-muted-foreground h-4 w-4 rotate-180" />
              <I18n>Dashboard</I18n>
            </Link>
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          <ProfileDetail profile={profile} />

          <RecordMetadataCard
            title="Account Information"
            cols={2}
            items={[
              { label: "Email", value: account.email },
              { label: "Name", value: account.name || "N/A" },
              { label: "Phone", value: account.phone || "N/A" },
              { label: "Role", value: account.role },
              { label: "Status", value: account.status },
              { label: "Verified", value: account.isVerified ? "Yes" : "No" },
              { label: "Last Login", value: formatDate(account.lastLoginAt) },
            ]}
          />
        </div>

        <div className="w-full space-y-6">
          <RecordMetadataCard
            title="Profile Metadata"
            cols={1}
            items={[
              { label: "Profile ID", value: profile.id },
              { label: "User ID", value: profile.userId },
              { label: "Full Name", value: profile.fullName || "N/A" },
              { label: "Headline", value: profile.headline || "N/A" },
              { label: "Designation", value: profile.designation || "N/A" },
              {
                label: "Experience Years",
                value: profile.experienceYears != null ? String(profile.experienceYears) : "N/A",
              },
              { label: "Public Profile", value: profile.isPublic ? "Yes" : "No" },
            ]}
          />

          <RecordMetadataCard
            title="Activity"
            cols={1}
            items={[
              { label: "Profile Created At", value: formatDate(profile.createdAt) },
              { label: "Profile Updated At", value: formatDate(profile.updatedAt) },
              { label: "Account Created At", value: formatDate(account.createdAt) },
              { label: "Account Updated At", value: formatDate(account.updatedAt) },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
