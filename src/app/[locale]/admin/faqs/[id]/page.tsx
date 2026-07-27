"use client";

import { useFaq } from "@/features/faq";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { HelpCircle } from "lucide-react";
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

export default function ViewFaqPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useFaq(id);

  if (isLoading) return <StateScreen state="loading" title="Loading FAQ details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="FAQ not found" compact />;

  const faq = data.data;

  const overview = [
    { label: "ID", value: faq.id },
    { label: "Question", value: faq.question },
    { label: "Order", value: String(faq.order) },
    { label: "Status", value: faq.status },
    { label: "Featured", value: faq.isFeatured ? "Yes" : "No" },
  ];

  const audit = [
    { label: "Created At", value: formatDate(faq.createdAt) },
    { label: "Updated At", value: formatDate(faq.updatedAt) },
    { label: "Published At", value: formatDate(faq.publishedAt) },
    { label: "Archived At", value: formatDate(faq.archivedAt) },
    {
      label: "Created By",
      value:
        faq.createdBy?.profile?.fullName || faq.createdBy?.name || faq.createdBy?.email || "N/A",
    },
    {
      label: "Updated By",
      value:
        faq.updatedBy?.profile?.fullName || faq.updatedBy?.name || faq.updatedBy?.email || "N/A",
    },
    { label: "Created By ID", value: faq.createdById || "N/A" },
    { label: "Updated By ID", value: faq.updatedById || "N/A" },
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={HelpCircle}
        eyebrow={<I18n>FAQ Details</I18n>}
        title={<>{faq.question}</>}
        actions={
          <>
            <Link href={`/admin/faqs/${faq.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/faqs">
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
            <StatusBadge status={faq.status as any} />
            {faq.isFeatured && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium">
                <I18n>Featured</I18n>
              </span>
            )}
            {faq.categories?.map((cat: any) => (
              <span
                key={cat.id}
                className="text-muted-foreground bg-muted/50 border-border rounded-full border px-3 py-0.5 text-xs font-medium"
              >
                {cat.title}
              </span>
            ))}
          </>
        }
      />

      <div className="3xl:grid-cols-5 5xl:grid-cols-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RelatedRecordsSection
            title="Categories"
            records={faq.categories?.map((c: any) => ({
              id: c.id,
              title: c.title,
            }))}
            hrefPrefix="categories"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Events"
            records={faq.events?.map((e: any) => ({ id: e.id, title: e.title }))}
            hrefPrefix="events"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Services"
            records={faq.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />

          <RecordMetadataCard title="Audit Trail" cols={2} items={audit} />
        </div>

        <div className="space-y-6">
          <Card className="border-border bg-card/60 ui-card-hover rounded-xl border p-6 shadow-sm">
            <h2 className="text-foreground border-border mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Question</I18n>
            </h2>
            <p className="text-foreground mb-6 text-base font-semibold">{faq.question}</p>
            <h2 className="text-foreground border-border mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Answer</I18n>
            </h2>
            <div className="prose dark:prose-invert text-foreground/90 max-w-none text-sm leading-relaxed">
              <p className="text-muted-foreground whitespace-pre-wrap">{faq.answer}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
