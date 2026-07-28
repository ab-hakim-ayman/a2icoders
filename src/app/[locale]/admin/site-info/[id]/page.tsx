"use client";

import { useSiteInfo } from "@/features/site-info";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { Link } from "@/shared/i18n";
import {
  ArrowLeft,
  Pencil,
  Globe,
  ImageIcon,
  ExternalLink,
  Search,
  FileText,
  MapPin,
  Clock,
  Phone,
  Mail,
  Palette,
  Scale,
} from "lucide-react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewSiteInfoPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useSiteInfo(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading site info details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load site info" compact />;
  if (!data?.data)
    return <StateScreen state="notFound" title="Site info record not found" compact />;

  const siteInfo = data.data;

  const overview = [
    { label: "ID", value: siteInfo.id },
    { label: "Key", value: siteInfo.key },
    { label: "Site Title", value: siteInfo.siteTitle },
    { label: "Company Title", value: siteInfo.companyTitle },
    { label: "Tagline", value: siteInfo.tagline || "N/A" },
    { label: "Short Description", value: siteInfo.shortDesc || "N/A" },
    { label: "Site URL", value: siteInfo.siteUrl || "N/A" },
    { label: "Business Type", value: siteInfo.businessType || "N/A" },
    { label: "Founded Year", value: siteInfo.foundedYear?.toString() || "N/A" },
  ];

  const contact = [
    { label: "Email", value: siteInfo.email || "N/A" },
    { label: "Phone", value: siteInfo.phone || "N/A" },
    { label: "Address", value: siteInfo.address || "N/A" },
    { label: "Office Hours", value: siteInfo.officeHours || "N/A" },
    { label: "Map Embed URL", value: siteInfo.mapEmbedUrl || "N/A" },
  ];

  const brandColors = [
    { label: "Primary Color", value: siteInfo.primaryColor || "N/A" },
    { label: "Secondary Color", value: siteInfo.secondaryColor || "N/A" },
  ];

  const legal = [
    { label: "Copyright Text", value: siteInfo.copyrightText || "N/A" },
    { label: "Privacy Policy URL", value: siteInfo.privacyPolicyUrl || "N/A" },
    { label: "Terms URL", value: siteInfo.termsUrl || "N/A" },
  ];

  const social = [
    { label: "LinkedIn", value: siteInfo.linkedin || "N/A" },
    { label: "GitHub", value: siteInfo.github || "N/A" },
    { label: "Behance", value: siteInfo.behance || "N/A" },
    { label: "YouTube", value: siteInfo.youtube || "N/A" },
    { label: "Facebook", value: siteInfo.facebook || "N/A" },
  ];

  const media = [
    { label: "Logo", value: siteInfo.logo || "N/A" },
    { label: "Dark Logo", value: siteInfo.darkLogo || "N/A" },
    { label: "Favicon", value: siteInfo.favicon || "N/A" },
    { label: "OG Image", value: siteInfo.ogImage || "N/A" },
  ];

  const seo = [
    { label: "SEO Title", value: siteInfo.seoTitle || "N/A" },
    { label: "SEO Description", value: siteInfo.seoDescription || "N/A" },
    {
      label: "SEO Keywords",
      value: siteInfo.seoKeywords?.length ? siteInfo.seoKeywords.join(", ") : "N/A",
    },
  ];

  const activity = [
    {
      label: "Created By",
      value: siteInfo.createdBy?.name || siteInfo.createdBy?.email || "N/A",
    },
    {
      label: "Updated By",
      value: siteInfo.updatedBy?.name || siteInfo.updatedBy?.email || "N/A",
    },
    { label: "Created At", value: formatDate(siteInfo.createdAt) },
    { label: "Updated At", value: formatDate(siteInfo.updatedAt) },
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Globe}
        eyebrow={<I18n>Site Info Details</I18n>}
        title={<>{siteInfo.siteTitle}</>}
        actions={
          <>
            <Link href={`/admin/site-info/${siteInfo.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/site-info">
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
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RecordMetadataCard title="Contact" cols={2} items={contact} />

          <RecordMetadataCard title="Social Links" cols={2} items={social} />

          <RecordMetadataCard title="Brand Colors" cols={2} items={brandColors} />

          <RecordMetadataCard title="Legal" cols={2} items={legal} />

          <RecordMetadataCard title="SEO" cols={2} items={seo} />
        </div>

        <div className="space-y-6">
          <RecordMetadataCard title="Media" items={media} />

          <RecordMetadataCard title="Activity" items={activity} />

          {siteInfo.logo && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Logo</I18n>
              </div>
              <div className="bg-muted/20 relative flex h-24 items-center justify-center p-4">
                <Image
                  src={siteInfo.logo}
                  alt="Logo"
                  width={100}
                  height={45}
                  className="object-contain"
                  unoptimized
                />
              </div>
            </Card>
          )}

          {siteInfo.darkLogo && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Dark Logo</I18n>
              </div>
              <div className="bg-muted/20 relative flex h-24 items-center justify-center p-4">
                <Image
                  src={siteInfo.darkLogo}
                  alt="Dark Logo"
                  width={100}
                  height={45}
                  className="object-contain"
                  unoptimized
                />
              </div>
            </Card>
          )}

          {siteInfo.favicon && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Favicon</I18n>
              </div>
              <div className="bg-muted/20 relative flex h-20 items-center justify-center p-4">
                <Image
                  src={siteInfo.favicon}
                  alt="Favicon"
                  width={28}
                  height={28}
                  className="object-contain"
                  unoptimized
                />
              </div>
            </Card>
          )}

          {siteInfo.ogImage && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-36 w-full">
                <Image
                  src={siteInfo.ogImage}
                  alt="OG Image"
                  fill
                  unoptimized
                  className="object-contain p-4"
                />
              </div>
            </Card>
          )}

          {siteInfo.mapEmbedUrl && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="p-4">
                <p className="text-muted-foreground/80 mb-2 text-xs font-bold tracking-wider uppercase">
                  <I18n>Map Embed URL</I18n>
                </p>
                <p className="text-foreground bg-muted/30 border-border rounded-lg border p-4 text-xs leading-relaxed font-semibold break-all">
                  {siteInfo.mapEmbedUrl}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
