import { Globe, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { partnerService } from "@/features/partner/server";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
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
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Globe}
        eyebrow={<I18n>Partner Details</I18n>}
        title={<>{partner.title}</>}
        description={partner.shortDesc}
        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/partners/${partner.id}/edit`} className="flex items-center">
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/partners" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={partner.status as any} />
            {partner.isFeatured && (
              <span className="border-primary/20 bg-primary/10 text-primary rounded-full border px-2.5 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </span>
            )}
            <span className="text-muted-foreground bg-muted/40 border-border/30 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              {partner.type}
            </span>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div>
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />
        </div>

        <div className="space-y-6">
          {partner.logo && (
            <div className="border-border/50 bg-card/60 ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="border-border/50 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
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
