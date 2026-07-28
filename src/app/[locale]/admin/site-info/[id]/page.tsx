"use client";

import { useSiteInfo } from "@/features/site-info";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { Globe } from "lucide-react";
import { useParams } from "next/navigation";

export default function ViewSiteInfoPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useSiteInfo(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading site info details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load site info" compact />;
  if (!data?.data)
    return <StateScreen state="notFound" title="Site info record not found" compact />;

  const siteInfo = data.data;

  const config: DetailEngineConfig<typeof siteInfo> = {
    titleKey: "siteTitle",
    subtitleKey: "tagline",
    headerIcon: Globe,
    eyebrow: "Site Info Details",
    actions: {
      editHref: `/admin/site-info/${siteInfo.id}/edit`,
      backHref: "/admin/site-info",
    },
    mainSections: [
      {
        title: "Overview",
        fields: [
          { label: "Key", key: "key", type: "text", gridSpan: 6 },
          { label: "Company Title", key: "companyTitle", type: "text", gridSpan: 6 },
          { label: "Short Description", key: "shortDesc", type: "text", gridSpan: 12 },
          { label: "Site URL", key: "siteUrl", type: "link", gridSpan: 6 },
          { label: "Business Type", key: "businessType", type: "text", gridSpan: 6 },
          { label: "Founded Year", key: "foundedYear", type: "text", gridSpan: 6 },
        ],
      },
      {
        title: "Contact Information",
        fields: [
          { label: "Email", key: "email", type: "text", gridSpan: 6 },
          { label: "Phone", key: "phone", type: "text", gridSpan: 6 },
          { label: "Address", key: "address", type: "text", gridSpan: 12 },
          { label: "Office Hours", key: "officeHours", type: "text", gridSpan: 6 },
          { label: "Map Embed URL", key: "mapEmbedUrl", type: "link", gridSpan: 12 },
        ],
      },
      {
        title: "Social Links",
        fields: [
          { label: "LinkedIn", key: "linkedin", type: "link", gridSpan: 6 },
          { label: "GitHub", key: "github", type: "link", gridSpan: 6 },
          { label: "Behance", key: "behance", type: "link", gridSpan: 6 },
          { label: "YouTube", key: "youtube", type: "link", gridSpan: 6 },
          { label: "Facebook", key: "facebook", type: "link", gridSpan: 6 },
        ],
      },
      {
        title: "Brand Colors",
        fields: [
          { label: "Primary Color", key: "primaryColor", type: "text", gridSpan: 6 },
          { label: "Secondary Color", key: "secondaryColor", type: "text", gridSpan: 6 },
        ],
      },
      {
        title: "Legal Info",
        fields: [
          { label: "Copyright Text", key: "copyrightText", type: "text", gridSpan: 12 },
          { label: "Privacy Policy URL", key: "privacyPolicyUrl", type: "link", gridSpan: 6 },
          { label: "Terms URL", key: "termsUrl", type: "link", gridSpan: 6 },
        ],
      },
      {
        title: "SEO Metadata",
        fields: [
          { label: "SEO Title", key: "seoTitle", type: "text", gridSpan: 12 },
          { label: "SEO Description", key: "seoDescription", type: "text", gridSpan: 12 },
          {
            label: "SEO Keywords",
            key: "seoKeywords",
            type: "custom",
            gridSpan: 12,
            render: (rec) => (rec.seoKeywords?.length ? rec.seoKeywords.join(", ") : "—"),
          },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Logos & Visual Assets",
        fields: [
          { label: "Logo", key: "logo", type: "media", gridSpan: 12 },
          { label: "Dark Logo", key: "darkLogo", type: "media", gridSpan: 12 },
          { label: "Favicon", key: "favicon", type: "media", gridSpan: 12 },
          { label: "OG Image", key: "ogImage", type: "media", gridSpan: 12 },
        ],
      },
      {
        title: "Audit Trail",
        fields: [
          {
            label: "Created By",
            key: "createdBy",
            type: "custom",
            gridSpan: 12,
            render: (rec) => rec.createdBy?.name || rec.createdBy?.email || "—",
          },
          {
            label: "Updated By",
            key: "updatedBy",
            type: "custom",
            gridSpan: 12,
            render: (rec) => rec.updatedBy?.name || rec.updatedBy?.email || "—",
          },
          { label: "Created At", key: "createdAt", type: "datetime", gridSpan: 12 },
          { label: "Updated At", key: "updatedAt", type: "datetime", gridSpan: 12 },
        ],
      },
    ],
  };

  return <DetailEngine data={siteInfo} config={config as any} />;
}
