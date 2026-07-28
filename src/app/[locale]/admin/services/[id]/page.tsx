"use client";

import { useService } from "@/features/service";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link } from "@/shared/i18n";
import { ArrowLeft, Pencil, Wrench, ImageIcon, FileText, Search } from "lucide-react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewServicePage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useService(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading service details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load service" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Service record not found" compact />;

  const service = data.data;

  const overview = [
    { label: "ID", value: service.id },
    { label: "Title", value: service.title },
    { label: "Slug", value: service.slug },
    { label: "Short Description", value: service.shortDesc || "N/A" },
    { label: "Icon", value: service.icon || "N/A" },
    { label: "Order", value: String(service.order) },
    { label: "Status", value: service.status },
    { label: "Featured", value: service.isFeatured ? "Yes" : "No" },
  ];

  const media = [
    { label: "Card Image", value: service.cardImage || "N/A" },
    { label: "Hero Image", value: service.heroImage || "N/A" },
    { label: "Hero Video URL", value: service.heroVideoUrl || "N/A" },
    { label: "Demo Video URL", value: service.demoVideoUrl || "N/A" },
    { label: "OG Image", value: service.ogImage || "N/A" },
    {
      label: "Gallery Images",
      value: service.galleryImages?.length ? `${service.galleryImages.length} image(s)` : "N/A",
    },
  ];

  const seo = [
    { label: "SEO Title", value: service.seoTitle || "N/A" },
    { label: "SEO Description", value: service.seoDescription || "N/A" },
  ];

  const activity = [
    { label: "Published At", value: formatDate(service.publishedAt) },
    { label: "Archived At", value: formatDate(service.archivedAt) },
    {
      label: "Created By",
      value:
        service.createdBy?.profile?.fullName ||
        service.createdBy?.name ||
        service.createdBy?.email ||
        "N/A",
    },
    {
      label: "Updated By",
      value:
        service.updatedBy?.profile?.fullName ||
        service.updatedBy?.name ||
        service.updatedBy?.email ||
        "N/A",
    },
    { label: "Created At", value: formatDate(service.createdAt) },
    { label: "Updated At", value: formatDate(service.updatedAt) },
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Wrench}
        eyebrow={<I18n>Service Details</I18n>}
        title={<>{service.title}</>}
        description={service.shortDesc || undefined}
        actions={
          <>
            <Link href={`/admin/services/${service.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/services">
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
        badges={
          <>
            <StatusBadge status={service.status} />
            {service.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-3 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            <Badge
              variant="secondary"
              className="border-border bg-muted/60 rounded-full px-3 py-0.5 font-medium"
            >
              <I18n>Order</I18n> #{service.order}
            </Badge>
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RecordMetadataCard title="Media" cols={2} items={media} />

          <RecordMetadataCard title="SEO" cols={2} items={seo} />

          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <h3 className="text-foreground flex items-center gap-2 text-base font-bold">
                <FileText className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </h3>
              {service.contentJson ? (
                <div className="border-border bg-muted/30 rounded-lg border p-4">
                  <p className="text-muted-foreground text-xs font-medium">
                    <I18n>Rich content available</I18n>
                  </p>
                </div>
              ) : (
                <p className="text-muted-foreground text-xs italic">
                  <I18n>No content has been added yet.</I18n>
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <RecordMetadataCard title="Activity" items={activity} />

          <RelatedRecordsSection
            title="Categories"
            records={service.categories?.map((c: any) => ({ id: c.id, title: c.title }))}
            hrefPrefix="categories"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Tags"
            records={service.tags?.map((t: any) => ({ id: t.id, title: t.title }))}
            hrefPrefix="tags"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Industries"
            records={service.industries?.map((i: any) => ({ id: i.id, title: i.title }))}
            hrefPrefix="industries"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Technologies"
            records={service.technologies?.map((t: any) => ({ id: t.id, title: t.title }))}
            hrefPrefix="technologies"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Projects"
            records={service.projects?.map((p: any) => ({ id: p.id, title: p.title }))}
            hrefPrefix="projects"
            variant="list"
          />
          <RelatedRecordsSection
            title="FAQs"
            records={service.faqs?.map((f: any) => ({ id: f.id, title: f.question }))}
            hrefPrefix="faqs"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Testimonials"
            records={service.testimonials?.map((t: any) => ({ id: t.id, title: t.authorName }))}
            hrefPrefix="testimonials"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Specializations"
            records={service.specializations?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="specializations"
            variant="badges"
          />

          {service.cardImage && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Card Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={service.cardImage}
                  alt={service.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {service.galleryImages && service.galleryImages.length > 0 && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-3 text-base font-bold">
                  <I18n>Gallery</I18n>
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {service.galleryImages.map((img, i) => (
                    <Image
                      key={i}
                      src={img}
                      alt={"Gallery " + (i + 1)}
                      width={400}
                      height={300}
                      unoptimized
                      className="h-20 w-full rounded-lg object-cover"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
