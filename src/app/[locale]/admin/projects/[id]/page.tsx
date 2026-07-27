"use client";

import { useProject } from "@/features/project";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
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
  FileText,
} from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleDateString();
}

function formatDateTime(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewProjectPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useProject(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading project details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load project" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Project not found" compact />;

  const project = data.data;

  const overview = [
    { label: "ID", value: project.id },
    { label: "Title", value: project.title },
    { label: "Slug", value: project.slug },
    { label: "Short Description", value: project.shortDesc || "N/A" },
    { label: "Order", value: String(project.order) },
    { label: "Status", value: project.status },
    { label: "Featured", value: project.isFeatured ? "Yes" : "No" },
  ];

  const links = [
    { label: "Live URL", value: project.liveUrl || "N/A" },
    { label: "GitHub URL", value: project.githubUrl || "N/A" },
  ];

  const media = [
    { label: "Card Image", value: project.cardImage || "N/A" },
    { label: "Hero Image", value: project.heroImage || "N/A" },
    { label: "Hero Video URL", value: project.heroVideoUrl || "N/A" },
    { label: "Demo Video URL", value: project.demoVideoUrl || "N/A" },
    { label: "OG Image", value: project.ogImage || "N/A" },
    {
      label: "Gallery Images",
      value: project.galleryImages?.length ? `${project.galleryImages.length} image(s)` : "N/A",
    },
  ];

  const seo = [
    { label: "SEO Title", value: project.seoTitle || "N/A" },
    { label: "SEO Description", value: project.seoDescription || "N/A" },
  ];

  const activity = [
    { label: "Start Date", value: formatDate(project.startDate) },
    { label: "End Date", value: formatDate(project.endDate) },
    { label: "Published At", value: formatDateTime(project.publishedAt) },
    { label: "Archived At", value: formatDateTime(project.archivedAt) },
    {
      label: "Created By",
      value:
        project.createdBy?.profile?.fullName ||
        project.createdBy?.name ||
        project.createdBy?.email ||
        "N/A",
    },
    {
      label: "Updated By",
      value:
        project.updatedBy?.profile?.fullName ||
        project.updatedBy?.name ||
        project.updatedBy?.email ||
        "N/A",
    },
    { label: "Created At", value: formatDateTime(project.createdAt) },
    { label: "Updated At", value: formatDateTime(project.updatedAt) },
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FolderKanban}
        eyebrow={<I18n>Project Details</I18n>}
        title={<>{project.title}</>}
        description={project.shortDesc || undefined}
        actions={
          <>
            <Link href={`/admin/projects/${project.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/projects">
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={project.status} />
            {project.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-3 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            {project.technologies?.map((t) => (
              <Badge
                key={t.id}
                variant="secondary"
                className="border-border bg-muted/60 rounded-full px-3 py-0.5 font-medium"
              >
                {t.title}
              </Badge>
            ))}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RecordMetadataCard title="Media" cols={2} items={media} />

          <RecordMetadataCard title="SEO" cols={2} items={seo} />

          {(project.liveUrl || project.githubUrl || project.demoVideoUrl) && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                  <Globe className="text-primary/70 h-4 w-4" />
                  <I18n>Links</I18n>
                </h3>
                <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
                  {[
                    ["GitHub", project.githubUrl],
                    ["Live URL", project.liveUrl],
                    ["Video", project.demoVideoUrl],
                  ].map(([label, url]) => (
                    <div
                      key={label as string}
                      className="border-border bg-muted/30 flex items-center justify-between gap-3 rounded-lg border p-4"
                    >
                      <span className="text-muted-foreground text-xs font-bold">
                        {label as string}
                      </span>
                      {url ? (
                        <a
                          href={url as string}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                        >
                          <I18n>Open</I18n>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-muted-foreground text-xs font-medium">N/A</span>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <h3 className="text-foreground flex items-center gap-2 text-base font-bold">
                <FileText className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </h3>
              {project.contentJson ? (
                <div className="border-border bg-muted/30 rounded-lg border p-4">
                  <p className="text-muted-foreground text-xs font-medium">
                    <I18n>Rich content available</I18n>
                    {typeof project.contentJson === "object" && "blocks" in project.contentJson
                      ? ` (${(project.contentJson as any).blocks?.length || 0} blocks)`
                      : ""}
                  </p>
                </div>
              ) : (
                <p className="text-muted-foreground text-xs italic">
                  <I18n>No content available.</I18n>
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <RecordMetadataCard title="Activity" items={activity} />

          {project.cardImage && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Card Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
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

          {project.galleryImages && project.galleryImages.length > 0 && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-3 text-base font-bold">
                  <I18n>Gallery</I18n>
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {project.galleryImages.map((img, i) => (
                    <Image
                      key={i}
                      src={img}
                      alt={"Gallery " + (i + 1)}
                      width={400}
                      height={300}
                      unoptimized
                      className="h-20 w-full rounded-lg object-cover"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <RelatedRecordsSection
            title="Client"
            records={project.client ? [{ id: project.client.id, title: project.client.title }] : []}
            hrefPrefix="clients"
            variant="list"
          />
          <RelatedRecordsSection
            title="Industry"
            records={
              project.industry ? [{ id: project.industry.id, title: project.industry.title }] : []
            }
            hrefPrefix="industries"
            variant="list"
          />
          <RelatedRecordsSection
            title="Categories"
            records={project.categories?.map((c: any) => ({ id: c.id, title: c.title }))}
            hrefPrefix="categories"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Tags"
            records={project.tags?.map((t: any) => ({ id: t.id, title: t.title }))}
            hrefPrefix="tags"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Technologies"
            records={project.technologies?.map((t: any) => ({ id: t.id, title: t.title }))}
            hrefPrefix="technologies"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Services"
            records={project.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Case Study"
            records={
              project.caseStudy
                ? [{ id: project.caseStudy.id, title: project.caseStudy.title }]
                : []
            }
            hrefPrefix="case-studies"
            variant="list"
          />
        </div>
      </div>
    </div>
  );
}
