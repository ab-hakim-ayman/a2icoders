"use client";

import { useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTeamMember } from "@/features/team-member";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link } from "@/shared/i18n";
import { useLocale } from "next-intl";
import { ArrowLeft, Pencil, Users, Shield, Clock, Eye, Hash } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";
import { enumLabel } from "@/shared/utils/enum-label";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

function getMemberName(member: {
  user: {
    profile: { fullName: string | null } | null;
    name: string | null;
    email: string;
  };
}) {
  return member.user.profile?.fullName || member.user.name || member.user.email;
}

export default function AdminTeamMemberDetailPage() {
  const { id } = useParams<{ id: string }>();
  const locale = useLocale();
  const { data, isLoading, isPending, error } = useTeamMember(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading team member" compact />;
  if (error) return <StateScreen state="error" title="Failed to load team member" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Team member not found" compact />;

  const member = data.data;
  const profile = member.user.profile;
  const memberName = getMemberName(member);
  const designation = profile?.designation || profile?.headline || "No designation";

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Users}
        eyebrow={<I18n>Team Member Details</I18n>}
        title={<>{memberName}</>}
        description={designation}
        actions={
          <>
            <Link
              href={`/admin/team-members/${member.id}/edit`}
              className={buttonVariants({
                variant: "default",
                className:
                  "ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-5 shadow-sm",
              })}
            >
              <Pencil className="h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin/team-members"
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
            <StatusBadge status={member.isVisible ? "PUBLISHED" : "DRAFT"} />
            <Badge
              variant="secondary"
              className="border-border bg-muted/60 rounded-full px-3 py-0.5 font-medium"
            >
              {enumLabel(member.team.type)}
            </Badge>
            <span className="text-muted-foreground bg-muted/50 border-border rounded-full border px-3 py-0.5 text-xs font-medium">
              {enumLabel(member.role)}
            </span>
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          <RecordMetadataCard
            title="Membership Overview"
            cols={2}
            items={[
              { label: "ID", value: member.id },
              { label: "Team ID", value: member.teamId },
              { label: "User ID", value: member.userId },
              { label: "Team", value: member.team.title },
              { label: "Team Type", value: enumLabel(member.team.type) },
              { label: "Role", value: enumLabel(member.role) },
              { label: "Order", value: String(member.order) },
              { label: "Visible", value: member.isVisible ? "Yes" : "No" },
            ]}
          />

          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-3 p-6">
              <h3 className="text-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-bold">
                <Shield className="text-primary/70 h-4 w-4" />
                <I18n>User Account</I18n>
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="border-border bg-muted/30 rounded-lg border p-4.5">
                  <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                    Email
                  </dt>
                  <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                    {member.user.email}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 rounded-lg border p-4.5">
                  <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                    Phone
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {member.user.phone || "N/A"}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 rounded-lg border p-4.5">
                  <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                    Account Status
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {enumLabel(member.user.status)}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 rounded-lg border p-4.5">
                  <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                    Role
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {enumLabel(member.user.role)}
                  </dd>
                </div>
                <div className="border-border bg-muted/30 rounded-lg border p-4.5">
                  <dt className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                    Verified
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-semibold">
                    {member.user.isVerified ? "Yes" : "No"}
                  </dd>
                </div>
              </div>
            </CardContent>
          </Card>

          {profile?.skills && profile.skills.length > 0 && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="space-y-3 p-6">
                <h3 className="text-foreground text-sm font-semibold">
                  <I18n>Skills</I18n>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
                    >
                      {skill.title}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="w-full space-y-6">
          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-3 p-6">
              <h3 className="text-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-bold">
                <Users className="text-primary/70 h-4 w-4" />
                <I18n>Profile Information</I18n>
              </h3>
              {profile?.bio && (
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                  {profile.bio}
                </p>
              )}
              <div className="grid grid-cols-1 gap-3">
                {profile?.fullName && (
                  <div className="border-border bg-background/30 space-y-1 rounded-lg border p-4">
                    <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                      Full Name
                    </p>
                    <p className="text-foreground/90 text-sm font-medium">{profile.fullName}</p>
                  </div>
                )}
                {profile?.headline && (
                  <div className="border-border bg-background/30 space-y-1 rounded-lg border p-4">
                    <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                      Headline
                    </p>
                    <p className="text-foreground/90 text-sm font-medium">{profile.headline}</p>
                  </div>
                )}
                {profile?.designation && (
                  <div className="border-border bg-background/30 space-y-1 rounded-lg border p-4">
                    <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                      Designation
                    </p>
                    <p className="text-foreground/90 text-sm font-medium">{profile.designation}</p>
                  </div>
                )}
                {profile?.experienceYears != null && (
                  <div className="border-border bg-background/30 space-y-1 rounded-lg border p-4">
                    <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                      Experience Years
                    </p>
                    <p className="text-foreground/90 text-sm font-medium">
                      {profile.experienceYears} years
                    </p>
                  </div>
                )}
                {profile?.isPublic !== undefined && (
                  <div className="border-border bg-background/30 space-y-1 rounded-lg border p-4">
                    <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                      Public Profile
                    </p>
                    <p className="text-foreground/90 text-sm font-medium">
                      {profile.isPublic ? "Yes" : "No"}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-3 p-6">
              <h3 className="text-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-bold">
                <Hash className="text-primary/70 h-4 w-4" />
                <I18n>Social Links</I18n>
              </h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: "GitHub", url: profile?.githubUrl },
                  { label: "LinkedIn", url: profile?.linkedinUrl },
                  { label: "Portfolio", url: profile?.portfolioUrl },
                ].map((link) => (
                  <div
                    key={link.label}
                    className="border-border bg-background/30 flex items-center justify-between rounded-lg border px-3 py-3"
                  >
                    <span className="text-muted-foreground text-xs font-bold">{link.label}</span>
                    {link.url ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary text-xs font-semibold hover:underline"
                      >
                        <I18n>Open</I18n>
                      </a>
                    ) : (
                      <span className="text-muted-foreground/50 text-xs font-medium">
                        <I18n>N/A</I18n>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <RelatedRecordsSection
            title="Team"
            records={[{ id: member.team.id, title: member.team.title }]}
            hrefPrefix="teams"
            variant="list"
          />

          <RecordMetadataCard
            title="Activity"
            items={[
              { label: "Created At", value: formatDate(member.createdAt) },
              { label: "Updated At", value: formatDate(member.updatedAt) },
            ]}
            cols={2}
          />
        </div>
      </div>
    </div>
  );
}
