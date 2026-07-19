"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTeamMember } from "@/features/team-member";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { ArrowLeft, Pencil, Users } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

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
  const router = useRouter();
  const locale = useLocale();
  const { data, isLoading, error } = useTeamMember(id);

  if (isLoading) {
    return <StateScreen state="loading" title="Detail Loading" compact />;
  }
  if (error || !data?.data) {
    return <StateScreen state={error ? "error" : "notFound"} title="Detail Not Found" compact />;
  }

  const member = data.data;
  const profile = member.user.profile;

  const meta = [
    ["Team", member.team.title],
    [
      "Team Type",
      member.team.type
        .split("_")
        .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
        .join(" "),
    ],
    [
      "Role",
      member.role
        .split("_")
        .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
        .join(" "),
    ],
    ["Order", String(member.order)],
    ["Visible", member.isVisible ? "Yes" : "No"],
    ["Account Status", member.user.status],
    ["Email", member.user.email],
    ["Phone", member.user.phone || "N/A"],
    ["Created", new Date(member.createdAt).toLocaleString()],
    ["Updated", new Date(member.updatedAt).toLocaleString()],
  ];

  const memberName = getMemberName(member);
  const designation = profile?.designation || profile?.headline || "No Description";

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Users}
        eyebrow={<I18n>Team Member Details</I18n>}
        title={<>{memberName}</>}
        description={designation}
        actions={
          <>
            <Button
              onClick={() => router.push(`/${locale}/admin/team-members/${member.id}/edit`)}
              className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm"
            >
              <Pencil className="mr-2 h-4 w-4" />
              <I18n>Edit</I18n>
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/team-members`)}
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={member.isVisible ? "PUBLISHED" : "DRAFT"} />
            <Badge
              variant="secondary"
              className="border-border/50 bg-muted/60 rounded-full px-2.5 py-0.5 font-medium"
            >
              {member.team.type
                .split("_")
                .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
                .join(" ")}
            </Badge>
            <span className="text-muted-foreground bg-muted/50 border-border/30 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              {member.role
                .split("_")
                .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
                .join(" ")}
            </span>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2 3xl:grid-cols-4 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Membership Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          {profile?.skills && profile.skills.length > 0 && (
            <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="space-y-3 p-5">
                <h3 className="text-foreground text-sm font-semibold">
                  <I18n>Skills</I18n>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium"
                    >
                      {skill.title}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-3 p-5">
              <h3 className="text-foreground border-border/50 border-b pb-2 text-sm font-semibold">
                <I18n>Profile Information</I18n>
              </h3>

              {profile?.bio && (
                <p className="text-muted-foreground text-sm leading-relaxed">{profile.bio}</p>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2">
                {profile?.designation && (
                  <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-3">
                    <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                      <I18n>Designation</I18n>
                    </p>
                    <p className="text-foreground/90 text-sm font-medium">{profile.designation}</p>
                  </div>
                )}
                {profile?.department && (
                  <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-3">
                    <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                      <I18n>Department</I18n>
                    </p>
                    <p className="text-foreground/90 text-sm font-medium">{profile.department}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-3 p-5">
              <h3 className="text-foreground border-border/50 border-b pb-2 text-sm font-semibold">
                <I18n>Social Links</I18n>
              </h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: "GitHub", url: profile?.githubUrl },
                  { label: "LinkedIn", url: profile?.linkedinUrl },
                  { label: "Portfolio", url: profile?.portfolioUrl },
                  { label: "Facebook", url: profile?.facebookUrl },
                ].map((link) => (
                  <div
                    key={link.label}
                    className="border-border/80 bg-background/30 flex items-center justify-between rounded-none sm:rounded-xl border px-3 py-2"
                  >
                    <span className="text-muted-foreground">{link.label}</span>
                    {link.url ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary text-xs font-medium"
                      >
                        <I18n>Open</I18n>
                      </a>
                    ) : (
                      <span className="text-muted-foreground/50 text-xs">
                        <I18n>N/A</I18n>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
