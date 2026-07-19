"use client";

import { useProfile } from "@/features/profile";
import { ProfileDetail } from "@/features/profile";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link } from "@/shared/i18n";
import { ArrowRight, PencilLine, UserCog, Users } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function AdminProfileDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useProfile(id);

  if (isLoading) return <StateScreen state="loading" title="Loading profile details" compact />;

  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Profile not found" compact />;

  const profile = data.data;
  const meta = [
    ["Full name", profile.fullName || "N/A"],
    ["Designation", profile.designation || "N/A"],
    ["Experience", profile.experienceYears != null ? `${profile.experienceYears} years` : "N/A"],
    ["Public", profile.isPublic ? "Yes" : "No"],
    ["Created", formatDate(profile.createdAt)],
    ["Updated", formatDate(profile.updatedAt)],
  ];

  return (
    <div className="container-custom ui-admin-page ui-reveal-up py-4 sm:py-10">
      <div className="space-y-6">
        <AdminPageHeader
          icon={UserCog}
          eyebrow={<I18n>Profile Details</I18n>}
          title={profile.fullName || profile.designation || "Untitled Profile"}
          description={
            <I18n>Inspect the profile record that powers team pages and user bios.</I18n>
          }
          actions={
            <>
              <Link
                href="/admin/profiles"
                className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
              >
                <Users className="text-muted-foreground h-4 w-4" />
                <I18n>Profiles</I18n>
              </Link>
              <Link
                href={"/admin/profiles/" + id + "/edit"}
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-xs transition-all hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
              >
                <PencilLine className="h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
              <Link
                href="/admin/profiles/me"
                className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
              >
                <ArrowRight className="text-muted-foreground h-4 w-4 rotate-180" />
                <I18n>My Profile</I18n>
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
              <I18n>Record metadata</I18n>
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
