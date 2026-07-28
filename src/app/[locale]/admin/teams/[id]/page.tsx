"use client";

import { useParams } from "next/navigation";
import { useTeam } from "@/features/team";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { FolderKanban, ArrowLeft, Pencil, ImageIcon, Users, BookOpen, History } from "lucide-react";
import { Link } from "@/shared/i18n";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { enumLabel } from "@/shared/utils/enum-label";
import Image from "next/image";
import I18n from "@/shared/components/I18n";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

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

export default function ViewTeamPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useTeam(id);

  if (isLoading || isPending) return <StateScreen state="loading" title="Loading team" compact />;
  if (error) return <StateScreen state="error" title="Failed to load team" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Team not found" compact />;

  const team = data.data;
  const members = team.members || [];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FolderKanban}
        eyebrow={<I18n>Team Details</I18n>}
        title={<>{team.title}</>}
        description={team.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/teams/${team.id}/edit`}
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
              href="/admin/teams"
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
            <StatusBadge status={team.status as any} />
            <Badge variant="secondary" className="border-border bg-muted/60">
              {enumLabel(team.type)}
            </Badge>
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          <RecordMetadataCard
            title="Overview"
            cols={2}
            items={[
              { label: "ID", value: team.id },
              { label: "Title", value: team.title },
              { label: "Slug", value: team.slug },
              { label: "Short Description", value: team.shortDesc || "N/A" },
              { label: "Type", value: enumLabel(team.type) },
              { label: "Order", value: String(team.order) },
              { label: "Status", value: enumLabel(team.status) },
              { label: "Published At", value: formatDate(team.publishedAt) },
              { label: "Archived At", value: formatDate(team.archivedAt) },
            ]}
          />

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <BookOpen className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </div>
              <div className="prose dark:prose-invert text-foreground/90 max-w-none pt-1 text-sm leading-relaxed">
                {team.contentJson ? (
                  <ContentRenderer
                    variant="team"
                    content={team.contentJson as any}
                    legacyContent={typeof team.contentJson === "string" ? team.contentJson : null}
                  />
                ) : (
                  <p className="text-muted-foreground italic">
                    <I18n>No content available.</I18n>
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <Users className="text-primary/70 h-4 w-4" />
                <I18n>Members</I18n> ({members.length})
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="border-border bg-background/30 space-y-3 rounded-none border p-4 sm:rounded-xl"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-muted ring-border/50 relative h-10 w-10 shrink-0 overflow-hidden rounded-none ring-1 sm:rounded-xl">
                        {member.user.profile?.avatar || member.user.avatar ? (
                          <Image
                            src={member.user.profile?.avatar || member.user.avatar || ""}
                            alt={getMemberName(member)}
                            fill
                            sizes="40px"
                            unoptimized
                            className="object-cover"
                          />
                        ) : (
                          <div className="text-muted-foreground flex h-full w-full items-center justify-center text-xs font-semibold">
                            {getMemberName(member)
                              .split(/\s+/)
                              .slice(0, 2)
                              .map((item) => item[0]?.toUpperCase() ?? "")
                              .join("") || "?"}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-foreground truncate text-sm font-semibold">
                          {getMemberName(member)}
                        </p>
                        <p className="text-muted-foreground truncate text-xs">
                          {member.user.profile?.designation || member.user.profile?.headline || "—"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${member.isVisible ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground border-border"}`}
                      >
                        {member.isVisible ? "Visible" : "Hidden"}
                      </span>
                      <span className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
                        {member.role}
                      </span>
                    </div>
                  </div>
                ))}
                {members.length === 0 && (
                  <p className="text-muted-foreground col-span-2 text-xs italic">
                    <I18n>No members assigned to this team.</I18n>
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <RelatedRecordsSection
            title="Members"
            records={members.map((m: any) => ({ id: m.id, title: getMemberName(m) }))}
            hrefPrefix="team-members"
            variant="list"
          />
        </div>

        <div className="w-full space-y-6">
          {team.heroImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-64 w-full sm:h-72">
                <Image
                  src={team.heroImage}
                  alt={team.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {team.ogImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-40 w-full">
                <Image
                  src={team.ogImage}
                  alt={team.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          <RecordMetadataCard
            title="Activity"
            items={[
              {
                label: "Created By",
                value:
                  team.createdBy?.profile?.fullName ||
                  team.createdBy?.name ||
                  team.createdBy?.email ||
                  "N/A",
              },
              {
                label: "Updated By",
                value:
                  team.updatedBy?.profile?.fullName ||
                  team.updatedBy?.name ||
                  team.updatedBy?.email ||
                  "N/A",
              },
              { label: "Created At", value: formatDate(team.createdAt) },
              { label: "Updated At", value: formatDate(team.updatedAt) },
            ]}
            cols={2}
          />
        </div>
      </div>
    </div>
  );
}
