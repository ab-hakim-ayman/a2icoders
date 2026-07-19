import { FolderKanban, CalendarDays, ImageIcon, ArrowLeft, Pencil, Users } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { teamService } from "@/features/team/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContentRenderer } from "@/components/content/ContentRenderer";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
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

export default async function ViewTeamPage({ params }: PageProps) {
  const { locale, id } = await params;

  let team;
  try {
    team = await teamService.getById(id);
  } catch {
    notFound();
  }

  if (!team) {
    return <StateScreen state="notFound" title="Team record not found" compact />;
  }

  const members = team.members || [];
  const meta = [
    [
      "Type",
      team.type
        .split("_")
        .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
        .join(" "),
    ],
    ["Slug", team.slug],
    ["Order", String(team.order)],
    ["Members", String(members.length)],
    ["Published", team.status === "PUBLISHED" ? "Yes" : "No"],
    ["Archived", team.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created", new Date(team.createdAt).toLocaleString()],
    ["Updated", new Date(team.updatedAt).toLocaleString()],
    [
      "Created by",
      team.createdBy?.profile?.fullName || team.createdBy?.name || team.createdBy?.email || "N/A",
    ],
    [
      "Updated by",
      team.updatedBy?.profile?.fullName || team.updatedBy?.name || team.updatedBy?.email || "N/A",
    ],
    ["Published At", team.publishedAt ? new Date(team.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FolderKanban}
        eyebrow={<I18n>Team Details Workspace</I18n>}
        title={<>{team.title}</>}
        description={team.shortDesc}
        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/teams/${team.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/teams">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={team.status as any} />
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />
        </div>

        <div className="space-y-6">
          {team.heroImage && (
            <Card className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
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

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <div className="text-muted-foreground border-border/50 flex flex-wrap items-center gap-4 border-b pb-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(team.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                <I18n>Team Content</I18n>
              </h2>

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

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border/50 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <Users className="text-primary/70 h-4 w-4" />
                <I18n>Members (</I18n>
                {members.length})
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="border-border/80 bg-background/30 space-y-3 rounded-none sm:rounded-xl border p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-muted ring-border/50 relative h-10 w-10 shrink-0 overflow-hidden rounded-none sm:rounded-xl ring-1">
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
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${member.isVisible ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground border-border/30"}`}
                      >
                        {member.isVisible ? "Visible" : "Hidden"}
                      </span>
                      <span className="text-muted-foreground text-[10px] font-medium tracking-wider uppercase">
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
        </div>
      </div>
    </div>
  );
}
