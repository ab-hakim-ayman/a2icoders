"use client";

import { useParams } from "next/navigation";
import { useSpecialization } from "@/features/specialization";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import {
  Layers3,
  ArrowLeft,
  Pencil,
  SearchCheck,
  ImageIcon,
  BookOpen,
  History,
} from "lucide-react";
import { Link } from "@/shared/i18n";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { enumLabel } from "@/shared/utils/enum-label";
import Image from "next/image";
import I18n from "@/shared/components/I18n";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewSpecializationPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useSpecialization(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading specialization" compact />;
  if (error) return <StateScreen state="error" title="Failed to load specialization" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Specialization not found" compact />;

  const spec = data.data;

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Layers3}
        eyebrow={<I18n>Specialization Details</I18n>}
        title={<>{spec.title}</>}
        description={spec.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/specializations/${spec.id}/edit`}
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
              href="/admin/specializations"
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
            <StatusBadge status={spec.status as any} />
            {spec.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-3 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          <RecordMetadataCard
            title="Overview"
            cols={2}
            items={[
              { label: "ID", value: spec.id },
              { label: "Title", value: spec.title },
              { label: "Slug", value: spec.slug },
              { label: "Icon", value: spec.icon || "N/A" },
              { label: "Short Description", value: spec.shortDesc || "N/A" },
              { label: "Order", value: String(spec.order) },
              { label: "Featured", value: spec.isFeatured ? "Yes" : "No" },
              { label: "Status", value: enumLabel(spec.status) },
              { label: "Published At", value: formatDate(spec.publishedAt) },
              { label: "Archived At", value: formatDate(spec.archivedAt) },
            ]}
          />

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <SearchCheck className="text-primary/70 h-4 w-4" />
                <I18n>SEO</I18n>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="border-border bg-background/30 min-w-0 space-y-1 rounded-lg border p-4.5">
                  <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                    <I18n>SEO Title</I18n>
                  </p>
                  <p
                    className="text-foreground/90 truncate text-sm font-semibold"
                    title={spec.seoTitle || "—"}
                  >
                    {spec.seoTitle || "—"}
                  </p>
                </div>
                <div className="border-border bg-background/30 min-w-0 space-y-1 rounded-lg border p-4.5">
                  <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                    <I18n>SEO Description</I18n>
                  </p>
                  <p
                    className="text-muted-foreground truncate text-xs leading-relaxed font-medium"
                    title={spec.seoDescription || "—"}
                  >
                    {spec.seoDescription || "—"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full space-y-6">
          {spec.heroImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={spec.heroImage}
                  alt={spec.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {spec.cardImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Card Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-40 w-full">
                <Image
                  src={spec.cardImage}
                  alt={spec.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {spec.ogImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-40 w-full">
                <Image
                  src={spec.ogImage}
                  alt={spec.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {spec.heroVideoUrl && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Video URL</I18n>
              </div>
              <CardContent className="p-4">
                <p className="text-foreground/90 truncate font-mono text-sm break-all">
                  {spec.heroVideoUrl}
                </p>
              </CardContent>
            </Card>
          )}

          {spec.demoVideoUrl && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Demo Video URL</I18n>
              </div>
              <CardContent className="p-4">
                <p className="text-foreground/90 truncate font-mono text-sm break-all">
                  {spec.demoVideoUrl}
                </p>
              </CardContent>
            </Card>
          )}

          {spec.galleryImages && spec.galleryImages.length > 0 && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Gallery Images</I18n> ({String(spec.galleryImages.length)})
              </div>
              <CardContent className="grid grid-cols-3 gap-2 p-4">
                {spec.galleryImages.map((img, i) => (
                  <div
                    key={i}
                    className="bg-muted/20 relative aspect-square overflow-hidden rounded-lg"
                  >
                    <Image
                      src={img}
                      alt={`Gallery ${i + 1}`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <BookOpen className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </div>
              <div className="prose dark:prose-invert text-foreground/90 max-w-none text-xs leading-relaxed">
                {spec.contentJson ? (
                  <ContentRenderer
                    variant="specialization"
                    content={spec.contentJson as any}
                    legacyContent={typeof spec.contentJson === "string" ? spec.contentJson : null}
                  />
                ) : (
                  <p className="text-muted-foreground italic">
                    <I18n>No content available.</I18n>
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <RelatedRecordsSection
            title="Services"
            records={spec.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />

          <RecordMetadataCard
            title="Activity"
            items={[
              {
                label: "Created By",
                value:
                  spec.createdBy?.profile?.fullName ||
                  spec.createdBy?.name ||
                  spec.createdBy?.email ||
                  "N/A",
              },
              {
                label: "Updated By",
                value:
                  spec.updatedBy?.profile?.fullName ||
                  spec.updatedBy?.name ||
                  spec.updatedBy?.email ||
                  "N/A",
              },
              { label: "Created At", value: formatDate(spec.createdAt) },
              { label: "Updated At", value: formatDate(spec.updatedAt) },
            ]}
            cols={2}
          />
        </div>
      </div>
    </div>
  );
}
