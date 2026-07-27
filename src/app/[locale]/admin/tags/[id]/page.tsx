"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTag } from "@/features/tag";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link } from "@/shared/i18n";
import { Hash } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewTagPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useTag(id);

  if (isLoading) return <StateScreen state="loading" title="Loading tag details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Tag not found" compact />;

  const tag = data.data;

  const overview = [
    { label: "ID", value: tag.id },
    { label: "Title", value: tag.title },
    { label: "Slug", value: tag.slug },
    { label: "Status", value: tag.status },
  ];

  const audit = [
    { label: "Created At", value: formatDate(tag.createdAt) },
    { label: "Updated At", value: formatDate(tag.updatedAt) },
    { label: "Published At", value: formatDate(tag.publishedAt) },
    { label: "Archived At", value: formatDate(tag.archivedAt) },
    {
      label: "Created By",
      value:
        tag.createdBy?.profile?.fullName || tag.createdBy?.name || tag.createdBy?.email || "N/A",
    },
    {
      label: "Updated By",
      value:
        tag.updatedBy?.profile?.fullName || tag.updatedBy?.name || tag.updatedBy?.email || "N/A",
    },
    { label: "Created By ID", value: tag.createdById || "N/A" },
    { label: "Updated By ID", value: tag.updatedById || "N/A" },
  ];

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Hash}
        eyebrow={<I18n>Tag Details</I18n>}
        title={tag.title}
        badges={<StatusBadge status={tag.status as any} />}
        actions={
          <>
            <Link href={`/admin/tags/${tag.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/tags">
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-5 shadow-sm"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
      />

      <div className="3xl:grid-cols-4 5xl:grid-cols-8 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RelatedRecordsSection
            title="Blogs"
            records={tag.blogs?.map((b: any) => ({ id: b.id, title: b.title }))}
            hrefPrefix="blogs"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Projects"
            records={tag.projects?.map((p: any) => ({ id: p.id, title: p.title }))}
            hrefPrefix="projects"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Services"
            records={tag.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Case Studies"
            records={tag.caseStudies?.map((cs: any) => ({
              id: cs.id,
              title: cs.title,
            }))}
            hrefPrefix="case-studies"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Technologies"
            records={tag.technologies?.map((t: any) => ({
              id: t.id,
              title: t.title,
            }))}
            hrefPrefix="technologies"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Skills"
            records={tag.skills?.map((sk: any) => ({ id: sk.id, title: sk.title }))}
            hrefPrefix="skills"
            variant="badges"
          />
        </div>

        <div className="space-y-6">
          <RecordMetadataCard title="Audit Trail" cols={2} items={audit} />

          <Card className="bg-card/60 border-border ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-foreground border-border border-b pb-2 text-lg font-bold">
                <I18n>Description</I18n>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {tag.shortDesc || "No tag description available."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
