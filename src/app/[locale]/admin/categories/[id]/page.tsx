"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCategory } from "@/features/category";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link } from "@/shared/i18n";
import { FolderTree } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useCategory(id);

  if (isLoading) return <StateScreen state="loading" title="Loading category details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Category not found" compact />;

  const cat = data.data;

  const overview = [
    { label: "ID", value: cat.id },
    { label: "Title", value: cat.title },
    { label: "Slug", value: cat.slug },
    { label: "Scope", value: cat.scope },
    { label: "Order", value: String(cat.order) },
    { label: "Status", value: cat.status },
  ];

  const audit = [
    { label: "Created At", value: formatDate(cat.createdAt) },
    { label: "Updated At", value: formatDate(cat.updatedAt) },
    { label: "Published At", value: formatDate(cat.publishedAt) },
    { label: "Archived At", value: formatDate(cat.archivedAt) },
    {
      label: "Created By",
      value:
        cat.createdBy?.profile?.fullName || cat.createdBy?.name || cat.createdBy?.email || "N/A",
    },
    {
      label: "Updated By",
      value:
        cat.updatedBy?.profile?.fullName || cat.updatedBy?.name || cat.updatedBy?.email || "N/A",
    },
    { label: "Created By ID", value: cat.createdById || "N/A" },
    { label: "Updated By ID", value: cat.updatedById || "N/A" },
  ];

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FolderTree}
        eyebrow={<I18n>Category Details</I18n>}
        title={cat.title}
        badges={
          <>
            <StatusBadge status={cat.status as any} />
            <span className="border-border bg-muted/50 text-muted-foreground inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold">
              {cat.scope}
            </span>
          </>
        }
        actions={
          <>
            <Link href={`/admin/categories/${cat.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/categories">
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
            records={cat.blogs?.map((b: any) => ({ id: b.id, title: b.title }))}
            hrefPrefix="blogs"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Projects"
            records={cat.projects?.map((p: any) => ({ id: p.id, title: p.title }))}
            hrefPrefix="projects"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Services"
            records={cat.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Case Studies"
            records={cat.caseStudies?.map((cs: any) => ({
              id: cs.id,
              title: cs.title,
            }))}
            hrefPrefix="case-studies"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Technologies"
            records={cat.technologies?.map((t: any) => ({
              id: t.id,
              title: t.title,
            }))}
            hrefPrefix="technologies"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Skills"
            records={cat.skills?.map((sk: any) => ({ id: sk.id, title: sk.title }))}
            hrefPrefix="skills"
            variant="badges"
          />
          <RelatedRecordsSection
            title="FAQs"
            records={cat.faqs?.map((f: any) => ({ id: f.id, title: f.question }))}
            hrefPrefix="faqs"
            variant="badges"
          />
        </div>

        <div className="space-y-6">
          <RecordMetadataCard title="Audit Trail" cols={2} items={audit} />

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-foreground border-border border-b pb-2 text-lg font-bold">
                <I18n>Description</I18n>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {cat.shortDesc || "No category description available."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
