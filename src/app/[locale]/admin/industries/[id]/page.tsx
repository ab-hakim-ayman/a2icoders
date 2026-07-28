"use client";

import { useParams } from "next/navigation";
import { Link, useRouter } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { useIndustry, useDeleteIndustry } from "@/features/industry";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Factory,
  PencilLine,
  Trash2,
  ArrowLeft,
  ImageIcon,
  Hash,
  Eye,
  Clock,
  Calendar,
  History,
  UserCog,
  Star,
  FileText,
  Video,
  Globe,
} from "lucide-react";
import Image from "next/image";
import I18n from "@/shared/components/I18n";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function IndustryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useIndustry(id);
  const deleteIndustry = useDeleteIndustry();

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading industry details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load industry" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Industry not found" compact />;

  const industry = data.data;

  const handleDelete = async () => {
    if (!confirm("Delete this industry permanently?")) return;
    await deleteIndustry.mutateAsync(id);
    router.push("/admin/industries");
  };

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Factory}
        eyebrow={<I18n>Industry Details</I18n>}
        title={<>{industry.title}</>}
        description={industry.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/industries/${industry.id}/edit`}
              className={buttonVariants({
                variant: "default",
                className:
                  "ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-5 shadow-sm",
              })}
            >
              <PencilLine className="h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <button
              onClick={handleDelete}
              className="border-border bg-surface-elevated text-destructive hover:bg-muted hover:text-destructive/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </button>
            <Link
              href="/admin/industries"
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
            <StatusBadge status={industry.status as any} />
            {industry.isFeatured && (
              <Badge className="border-amber-500/20 bg-amber-500/10 text-amber-500">
                <Star className="mr-1 h-3 w-3" /> Featured
              </Badge>
            )}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          {/* Overview */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
              <Hash className="text-primary/70 h-4 w-4" />
              <I18n>Overview</I18n>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  ID
                </dt>
                <dd className="text-foreground mt-1 truncate font-mono text-xs" title={industry.id}>
                  {industry.id}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Hash className="h-3 w-3" /> Slug
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {industry.slug}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <FileText className="h-3 w-3" /> Title
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {industry.title}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <FileText className="h-3 w-3" /> Short Description
                </dt>
                <dd className="text-foreground mt-1 line-clamp-2 text-sm">
                  {industry.shortDesc || "N/A"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Star className="h-3 w-3" /> Order
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">{industry.order}</dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <ImageIcon className="h-3 w-3" /> Icon
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {industry.icon ? (
                    <span className="inline-flex items-center gap-1">
                      <Image
                        src={industry.icon}
                        alt="Icon"
                        width={20}
                        height={20}
                        unoptimized
                        className="inline-block"
                      />
                      {industry.icon}
                    </span>
                  ) : (
                    "N/A"
                  )}
                </dd>
              </div>
            </div>
          </div>

          {/* Content */}
          {!!industry.contentJson && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <FileText className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </h3>
              <p className="text-muted-foreground text-sm italic">
                <I18n>Content managed via the rich text editor.</I18n>
              </p>
            </div>
          )}

          {/* SEO */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
              <Globe className="text-primary/70 h-4 w-4" />
              <I18n>SEO</I18n>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  SEO Title
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {industry.seoTitle || "N/A"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  SEO Description
                </dt>
                <dd className="text-foreground mt-1 line-clamp-2 text-sm">
                  {industry.seoDescription || "N/A"}
                </dd>
              </div>
            </div>
          </div>

          {/* Gallery */}
          {industry.galleryImages && industry.galleryImages.length > 0 && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <ImageIcon className="text-primary/70 h-4 w-4" />
                <I18n>Gallery</I18n>
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {industry.galleryImages.map((url: string, index: number) => (
                  <div key={url} className="border-border overflow-hidden rounded-xl border">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={url}
                        alt={`${industry.title} gallery ${index + 1}`}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="w-full space-y-6">
          {/* Media */}
          {industry.cardImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Card Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={industry.cardImage}
                  alt={industry.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {industry.heroImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={industry.heroImage}
                  alt={industry.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {industry.ogImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <Eye className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={industry.ogImage}
                  alt="OG Image"
                  fill
                  unoptimized
                  className="object-contain p-4"
                />
              </div>
            </div>
          )}

          {industry.heroVideoUrl && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-muted-foreground mb-2 flex items-center gap-2 text-xs font-semibold">
                <Video className="h-3.5 w-3.5" />
                <I18n>Hero Video</I18n>
              </h3>
              <a
                href={industry.heroVideoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary inline-flex items-center gap-1 text-sm hover:underline"
              >
                {industry.heroVideoUrl}
              </a>
            </div>
          )}

          {industry.demoVideoUrl && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-muted-foreground mb-2 flex items-center gap-2 text-xs font-semibold">
                <Video className="h-3.5 w-3.5" />
                <I18n>Demo Video</I18n>
              </h3>
              <a
                href={industry.demoVideoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary inline-flex items-center gap-1 text-sm hover:underline"
              >
                {industry.demoVideoUrl}
              </a>
            </div>
          )}

          {/* Icon */}
          {industry.icon && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Icon</I18n>
              </div>
              <div className="bg-muted/20 relative flex h-24 items-center justify-center p-4">
                <div className="relative h-12 w-12">
                  <Image
                    src={industry.icon}
                    alt={industry.title}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          )}

          <RelatedRecordsSection
            title="Projects"
            records={industry.projects?.map((p: any) => ({ id: p.id, title: p.title }))}
            hrefPrefix="projects"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Services"
            records={industry.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />

          {/* Activity */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-muted-foreground mb-3 flex items-center gap-2 text-sm font-semibold">
              <History className="text-primary/70 h-4 w-4" />
              <I18n>Activity</I18n>
            </h3>
            <div className="space-y-3 text-xs">
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  Published At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(industry.publishedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  Archived At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(industry.archivedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Created At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(industry.createdAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Updated At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(industry.updatedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Created By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {industry.createdBy?.name || industry.createdBy?.email || "N/A"}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Updated By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {industry.updatedBy?.name || industry.updatedBy?.email || "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
