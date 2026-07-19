"use client";

import { useProject } from "@/features/project";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { Link } from "@/shared/i18n";
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  FolderKanban,
  Globe,
  ImageIcon,
  Pencil,
  PlayCircle,
} from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function ViewProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, error } = useProject(id);

  if (isLoading) return <StateScreen state="loading" title="Loading project details" compact />;

  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Project not found" compact />;

  const project = data.data;
  const meta = [
    ["Slug", project.slug],
    ["Order", String(project.order)],
    ["Client", project.client?.title || "N/A"],
    ["Published", project.status === "PUBLISHED" ? "Yes" : "No"],
    ["Featured", project.isFeatured ? "Yes" : "No"],
    ["Archived", project.status === "ARCHIVED" ? "Yes" : "No"],
    ["Start Date", project.startDate ? new Date(project.startDate).toLocaleDateString() : "N/A"],
    ["End Date", project.endDate ? new Date(project.endDate).toLocaleDateString() : "N/A"],
    [
      "Created by",
      project.createdBy?.profile?.fullName ||
        project.createdBy?.name ||
        project.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      project.updatedBy?.profile?.fullName ||
        project.updatedBy?.name ||
        project.updatedBy?.email ||
        "N/A",
    ],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      {}
      <AdminPageHeader
        icon={FolderKanban}
        eyebrow={<I18n>Project Details</I18n>}
        title={<>{project.title}</>}
        description={project.shortDesc}
        actions={
          <>
            <Button
              onClick={() => router.push(`/admin/projects/${project.id}/edit`)}
              className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm"
            >
              <Pencil className="mr-2 h-4 w-4" />
              <Link href={`/admin/projects/${project.id}/edit`}>
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push("/admin/projects")}
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <Link href="/admin/projects">
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={project.status as any} />
            {project.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            {project.technologies?.map((t) => (
              <Badge
                key={t.id}
                variant="secondary"
                className="border-border/50 bg-muted/60 rounded-full px-2.5 py-0.5 font-medium"
              >
                {t.title}
              </Badge>
            ))}
          </>
        }
      />

      {}
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        {}
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-5">
              <h3 className="text-muted-foreground border-border/50 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <Globe className="text-primary/70 h-4 w-4" />
                <I18n>Links</I18n>
              </h3>
              <div className="space-y-3 text-sm">
                <div className="border-border/80 bg-background/30 flex items-center justify-between gap-3 rounded-none sm:rounded-xl border px-4 py-3">
                  <span className="text-muted-foreground">
                    <I18n>GitHub</I18n>
                  </span>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary inline-flex items-center gap-2"
                    >
                      <I18n>Open</I18n>
                      <Globe className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">
                      <I18n>N/A</I18n>
                    </span>
                  )}
                </div>
                <div className="border-border/80 bg-background/30 flex items-center justify-between gap-3 rounded-none sm:rounded-xl border px-4 py-3">
                  <span className="text-muted-foreground">
                    <I18n>Live URL</I18n>
                  </span>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary inline-flex items-center gap-2"
                    >
                      <I18n>Open</I18n>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">
                      <I18n>N/A</I18n>
                    </span>
                  )}
                </div>
                <div className="border-border/80 bg-background/30 flex items-center justify-between gap-3 rounded-none sm:rounded-xl border px-4 py-3">
                  <span className="text-muted-foreground">
                    <I18n>Video</I18n>
                  </span>
                  {project.demoVideoUrl ? (
                    <a
                      href={project.demoVideoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary inline-flex items-center gap-2"
                    >
                      <I18n>Open</I18n>
                      <PlayCircle className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">
                      <I18n>N/A</I18n>
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {}
        <div className="space-y-6">
          {project.cardImage && (
            <Card className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Featured Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-64 w-full sm:h-72">
                <Image
                  src={project.cardImage}
                  alt={project.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {project.galleryImages.length > 0 && (
            <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm">
              <CardContent className="p-6">
                <h2 className="text-foreground mb-4 text-lg font-semibold">
                  <I18n>Gallery</I18n>
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {project.galleryImages.map((img, i) => (
                    <Image
                      key={i}
                      src={img}
                      alt={"Gallery image " + (i + 1)}
                      width={400}
                      height={300}
                      unoptimized
                      className="h-28 w-full rounded-xl object-cover"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <div className="text-muted-foreground border-border/50 flex flex-wrap items-center gap-4 border-b pb-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <I18n>Created</I18n> {new Date(project.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                <I18n>Content</I18n>
              </h2>

              {project.contentJson ? (
                <div className="border-border/80 bg-background/30 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground text-xs font-medium">
                    <I18n>Rich content available (</I18n>
                    {typeof project.contentJson === "object" && "blocks" in project.contentJson
                      ? `${(project.contentJson as any).blocks?.length || 0} blocks`
                      : "structured data"}
                    )
                  </p>
                </div>
              ) : (
                <p className="text-muted-foreground text-sm italic">
                  <I18n>No content available.</I18n>
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
