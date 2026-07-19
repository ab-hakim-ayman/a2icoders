"use client";

import { useCurrentUser } from "@/features/auth";
import { useMyProfile } from "@/features/profile";
import { ProfileDetail } from "@/features/profile";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link } from "@/shared/i18n";
import { ArrowRight, PencilLine, UserCog, Users } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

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

  if (currentUserQuery.isLoading || myProfileQuery.isLoading)
    return <StateScreen state="loading" title="Loading profile workspace" compact />;

  if (!account || !profile)
    return <StateScreen state="notFound" title="Profile not found" compact />;

  const meta = [
    ["Email", account.email],
    ["Role", account.role],
    ["Status", account.status],
    ["Verified", account.isVerified ? "Yes" : "No"],
    ["Last login", formatDate(account.lastLoginAt)],
  ];

  return (
    <div className="container-custom ui-admin-page ui-reveal-up py-4 sm:py-10">
      <div className="space-y-6">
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
              <span className="bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
                {account.role}
              </span>
              <span className="bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
                {account.status}
              </span>
              <span
                className={
                  account.isVerified
                    ? "bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                    : "bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                }
              >
                {account.isVerified ? "Verified" : "Unverified"}
              </span>
            </>
          }
          actions={
            <>
              <Link
                href="/admin/profiles"
                className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
              >
                <Users className="text-muted-foreground h-4 w-4" />
                <I18n>Profile directory</I18n>
              </Link>
              <Link
                href="/admin/profiles/me/edit"
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-xs transition-all hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
              >
                <PencilLine className="h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
              <Link
                href="/admin"
                className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
              >
                <ArrowRight className="text-muted-foreground h-4 w-4 rotate-180" />
                <I18n>Dashboard</I18n>
              </Link>
            </>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr] 3xl:grid-cols-5 5xl:grid-cols-8">
          <div className="space-y-6">
            <ProfileDetail profile={profile} />
          </div>
          <div className="ui-admin-section ui-card-hover sm:p-7">
            <h2 className="text-foreground text-lg font-semibold">
              <I18n>Account overview</I18n>
            </h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {meta.map(([label, value]) => (
                <div
                  key={label}
                  className="border-border/70 bg-surface-elevated/50 ui-card-hover rounded-none sm:rounded-lg border p-4 shadow-sm"
                >
                  <dt className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                    {label}
                  </dt>
                  <dd className="text-foreground mt-2 text-sm font-medium wrap-break-word">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
