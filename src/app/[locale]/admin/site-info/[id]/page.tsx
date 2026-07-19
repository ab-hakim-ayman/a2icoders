import { Globe, CalendarDays, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { siteInfoService } from "@/features/site-info/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewSiteInfoPage({ params }: PageProps) {
  const { locale, id } = await params;

  let siteInfo;
  try {
    siteInfo = await siteInfoService.getById(id);
  } catch {
    notFound();
  }

  if (!siteInfo) {
    return <StateScreen state="notFound" title="Site info record not found" compact />;
  }

  const meta = [
    ["Site Title", siteInfo.siteTitle],
    ["Company Title", siteInfo.companyTitle],
    ["Tagline", siteInfo.tagline || "N/A"],
    ["Email", siteInfo.email || "N/A"],
    ["Phone", siteInfo.phone || "N/A"],
    ["Site URL", siteInfo.siteUrl || "N/A"],
    ["Address", siteInfo.address || "N/A"],
    ["Business Type", siteInfo.businessType || "N/A"],
    ["Founded Year", siteInfo.foundedYear?.toString() || "N/A"],
    ["Created", new Date(siteInfo.createdAt).toLocaleString()],
    ["Updated", new Date(siteInfo.updatedAt).toLocaleString()],
    ["Created by", siteInfo.createdBy?.name || siteInfo.createdBy?.email || "N/A"],
    ["Updated by", siteInfo.updatedBy?.name || siteInfo.updatedBy?.email || "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Globe}
        eyebrow={<I18n>Site Info Details</I18n>}
        title={<>{siteInfo.siteTitle}</>}

        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/site-info/${siteInfo.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/site-info">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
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
          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border shadow-sm backdrop-blur-xs">
            <div className="space-y-4 p-5">
              <div className="text-muted-foreground border-border/50 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <CalendarDays className="text-primary/70 h-4 w-4" />
                <I18n>SEO & Branding</I18n>
              </div>
              <div className="space-y-3">
                <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                    <I18n>SEO Title</I18n>
                  </p>
                  <p className="text-foreground/90 text-sm font-medium">
                    {siteInfo.seoTitle || "—"}
                  </p>
                </div>
                <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                    <I18n>SEO Description</I18n>
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {siteInfo.seoDescription || "—"}
                  </p>
                </div>
                <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                    <I18n>SEO Keywords</I18n>
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {siteInfo.seoKeywords?.length ? siteInfo.seoKeywords.join(", ") : "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
