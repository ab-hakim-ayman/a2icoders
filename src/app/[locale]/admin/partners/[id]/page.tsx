import { Globe, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { partnerService } from "@/features/partner/server";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewPartnerPage({ params }: PageProps) {
  const { locale, id } = await params;

  let partner;
  try {
    partner = await partnerService.getById(id);
  } catch {
    notFound();
  }

  if (!partner) {
    return <StateScreen state="notFound" title="Partner record not found" compact />;
  }

  const meta = [
    ["Title", partner.title],
    ["Type", partner.type],
    ["Website", partner.website || "N/A"],
    ["Order", String(partner.order)],
    ["Featured", partner.isFeatured ? "Yes" : "No"],
    ["Created", new Date(partner.createdAt).toLocaleString()],
    ["Updated", new Date(partner.updatedAt).toLocaleString()],
    ["Created by", partner.createdBy?.name || partner.createdBy?.email || "N/A"],
    ["Updated by", partner.updatedBy?.name || partner.updatedBy?.email || "N/A"],
    ["Published At", partner.publishedAt ? new Date(partner.publishedAt).toLocaleString() : "N/A"],
    ["Archived At", partner.archivedAt ? new Date(partner.archivedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Globe}
        eyebrow={<I18n>Partner Details</I18n>}
        title={<>{partner.title}</>}
        description={partner.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/partners/${partner.id}/edit`}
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
              href="/admin/partners"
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
            <StatusBadge status={partner.status as any} />
            {partner.isFeatured && (
              <span className="border-primary/20 bg-primary/10 text-primary rounded-full border px-3 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </span>
            )}
            <span className="text-muted-foreground bg-muted/40 border-border rounded-full border px-3 py-0.5 text-xs font-medium">
              {partner.type}
            </span>
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          <RecordMetadataCard
            title="Overview"
            cols={2}
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />
        </div>

        <div className="space-y-6">
          {partner.logo && (
            <div className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-none border shadow-sm sm:rounded-lg">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <Globe className="h-3.5 w-3.5" />
                <I18n>Partner Logo</I18n>
              </div>
              <div className="bg-muted/20 flex items-center justify-center p-6">
                <img
                  src={partner.logo}
                  alt={partner.title}
                  className="h-24 w-auto object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
