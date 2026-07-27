"use client";

import { useTechnology } from "@/features/technology";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Cpu } from "lucide-react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewTechnologyPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useTechnology(id);

  if (isLoading) return <StateScreen state="loading" title="Loading technology details" compact />;
  if (error || !data?.data)
    return (
      <StateScreen state={error ? "error" : "notFound"} title="Technology not found" compact />
    );

  const tech = data.data;

  const overview = [
    { label: "ID", value: tech.id },
    { label: "Title", value: tech.title },
    { label: "Order", value: String(tech.order) },
    { label: "Status", value: tech.status },
  ];

  const audit = [
    { label: "Created At", value: formatDate(tech.createdAt) },
    { label: "Updated At", value: formatDate(tech.updatedAt) },
    { label: "Published At", value: formatDate(tech.publishedAt) },
    { label: "Archived At", value: formatDate(tech.archivedAt) },
    {
      label: "Created By",
      value:
        (tech as any).createdBy?.profile?.fullName ||
        (tech as any).createdBy?.name ||
        (tech as any).createdBy?.email ||
        "N/A",
    },
    {
      label: "Updated By",
      value:
        (tech as any).updatedBy?.profile?.fullName ||
        (tech as any).updatedBy?.name ||
        (tech as any).updatedBy?.email ||
        "N/A",
    },
    { label: "Created By ID", value: tech.createdById || "N/A" },
    { label: "Updated By ID", value: tech.updatedById || "N/A" },
  ];

  const media = [];
  if (tech.logo) {
    media.push({ label: "Logo", value: tech.logo });
  }

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Cpu}
        eyebrow={<I18n>Technology Details</I18n>}
        title={<>{tech.title}</>}
        actions={
          <>
            <Link href={`/admin/technologies/${tech.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/technologies">
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-5 shadow-sm"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={tech.status as any} />
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RelatedRecordsSection
            title="Categories"
            records={tech.categories?.map((c: any) => ({ id: c.id, title: c.title }))}
            hrefPrefix="categories"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Tags"
            records={tech.tags?.map((t: any) => ({ id: t.id, title: t.title }))}
            hrefPrefix="tags"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Projects"
            records={tech.projects?.map((p: any) => ({ id: p.id, title: p.title }))}
            hrefPrefix="projects"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Services"
            records={tech.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Audit Trail" cols={2} items={audit} />

          {tech.shortDesc && (
            <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="space-y-4 p-6">
                <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                  <I18n>Description</I18n>
                </div>
                <p className="text-foreground/90 text-sm leading-relaxed">{tech.shortDesc}</p>
              </CardContent>
            </Card>
          )}

          {tech.logo && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm backdrop-blur-xs">
              <div className="border-border text-muted-foreground bg-muted/20 border-b px-4 py-3 text-xs font-semibold">
                <I18n>Logo</I18n>
              </div>
              <div className="bg-muted/10 flex items-center justify-center p-8">
                <span className="text-muted-foreground font-mono text-sm">{tech.logo}</span>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
