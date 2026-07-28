import { Quote, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { quoteService } from "@/features/quote/server";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewQuotePage({ params }: PageProps) {
  const { id } = await params;

  let quote;
  try {
    quote = await quoteService.getById(id);
  } catch {
    notFound();
  }

  if (!quote) {
    return <StateScreen state="notFound" title="Quote record not found" compact />;
  }

  const authorName = quote.authorProfile?.fullName || quote.authorName || "N/A";
  const authorDesignation = quote.authorProfile?.designation || quote.authorDesignation || "N/A";

  const meta = [
    ["Quote", quote.quote.length > 120 ? quote.quote.substring(0, 120) + "..." : quote.quote],
    ["Author", authorName],
    ["Designation", authorDesignation],
    ["Company", quote.authorCompany || "N/A"],
    ["Type", quote.type],
    ["Featured", quote.isFeatured ? "Yes" : "No"],
    ["Order", String(quote.order)],
    ["Published", quote.status === "PUBLISHED" ? "Yes" : "No"],
    ["Archived", quote.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created by", quote.createdBy?.name || quote.createdBy?.email || "N/A"],
    ["Updated by", quote.updatedBy?.name || quote.updatedBy?.email || "N/A"],
    ["Created", new Date(quote.createdAt).toLocaleString()],
    ["Updated", new Date(quote.updatedAt).toLocaleString()],
    ["Published At", quote.publishedAt ? new Date(quote.publishedAt).toLocaleString() : "N/A"],
    ["Archived At", quote.archivedAt ? new Date(quote.archivedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Quote}
        eyebrow={<I18n>Quote Details</I18n>}
        title={<>{quote.title || authorName}</>}

        actions={
          <>
            <Link
              href={`/admin/quotes/${id}/edit`}
              className="bg-primary text-primary-foreground hover:bg-primary/80 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-5 text-sm font-medium shadow-sm"
            >
              <Pencil className="mr-2 h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin/quotes"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 text-sm font-medium shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={quote.status as any} />
            {quote.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-3 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            <span className="bg-muted/60 text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium">
              {quote.type}
            </span>
          </>
        }
      />

      <div className="3xl:grid-cols-5 5xl:grid-cols-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            cols={2}
            items={meta.map(([label, value]) => ({
              label,
              value: String(value),
            }))}
          />
        </div>

        <div className="space-y-6">
          <RelatedRecordsSection
            title="Author Profile"
            records={
              quote.authorProfile
                ? [
                  {
                    id: quote.authorProfile.id,
                    title: quote.authorProfile.fullName || quote.authorName,
                  },
                ]
                : []
            }
            hrefPrefix="profiles"
            variant="list"
          />

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                <I18n>Quote Content</I18n>
              </h2>
              <blockquote className="text-foreground/90 border-primary/30 border-l-4 pl-4 text-base leading-7 font-medium tracking-[-0.01em] italic">
                <I18n>&ldquo;</I18n>
                {quote.quote}
                <I18n>&rdquo;</I18n>
              </blockquote>

              <div className="border-border flex items-center gap-3 border-t pt-4">
                {quote.authorPhoto ? (
                  <img
                    src={quote.authorPhoto}
                    alt={authorName}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold">
                    {authorName
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((n) => n[0]?.toUpperCase())
                      .join("")}
                  </div>
                )}
                <div>
                  <p className="text-foreground text-sm font-semibold">{authorName}</p>
                  <p className="text-muted-foreground text-xs">{authorDesignation}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
