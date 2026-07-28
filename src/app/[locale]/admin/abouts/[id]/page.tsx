"use client";

import { useParams } from "next/navigation";
import { Link, useRouter } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { useAbout, useDeleteAbout } from "@/features/about";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  FileText,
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
} from "lucide-react";
import Image from "next/image";
import I18n from "@/shared/components/I18n";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function AboutDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useAbout(id);
  const deleteAbout = useDeleteAbout();

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading about details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load about" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="About not found" compact />;

  const about = data.data;

  const handleDelete = async () => {
    if (!confirm("Delete this about section permanently?")) return;
    await deleteAbout.mutateAsync(id);
    router.push("/admin/abouts");
  };

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FileText}
        eyebrow={<I18n>About Details</I18n>}
        title={<>{about.title}</>}
        description={about.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/abouts/${about.id}/edit`}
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
              href="/admin/abouts"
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
            <StatusBadge status={about.status as any} />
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
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  ID
                </dt>
                <dd className="text-foreground mt-1 truncate font-mono text-xs" title={about.id}>
                  {about.id}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Hash className="h-3 w-3" /> Key
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">{about.key}</dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <FileText className="h-3 w-3" /> Title
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {about.title}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <FileText className="h-3 w-3" /> Short Description
                </dt>
                <dd className="text-foreground mt-1 line-clamp-2 text-sm">
                  {about.shortDesc || "N/A"}
                </dd>
              </div>
            </div>
          </div>

          {/* Content */}
          {!!about.contentJson && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <FileText className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </h3>
              <ContentRenderer
                variant="about"
                content={about.contentJson as any}
                legacyContent={
                  typeof about.contentJson === "string" ? (about.contentJson as string) : null
                }
              />
            </div>
          )}

          {/* Gallery Images */}
          {about.galleryImages && about.galleryImages.length > 0 && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <ImageIcon className="text-primary/70 h-4 w-4" />
                <I18n>Gallery Images</I18n>
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {about.galleryImages.map((url: string, index: number) => (
                  <div key={url} className="border-border overflow-hidden rounded-xl border">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={url}
                        alt={`${about.title} gallery ${index + 1}`}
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
          {about.heroImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={about.heroImage}
                  alt={about.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {about.ogImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <Eye className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={about.ogImage}
                  alt="OG Image"
                  fill
                  unoptimized
                  className="object-contain p-4"
                />
              </div>
            </div>
          )}

          {/* Activity */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-muted-foreground mb-3 flex items-center gap-2 text-sm font-semibold">
              <History className="text-primary/70 h-4 w-4" />
              <I18n>Activity</I18n>
            </h3>
            <div className="space-y-3 text-xs">
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <I18n>Status</I18n>
                </span>
                <Badge
                  className={
                    about.status === "PUBLISHED"
                      ? "mt-1 border-green-500/20 bg-green-500/10 text-green-500"
                      : about.status === "ARCHIVED"
                        ? "mt-1 border-yellow-500/20 bg-yellow-500/10 text-yellow-500"
                        : "bg-muted text-muted-foreground border-border mt-1"
                  }
                >
                  {about.status}
                </Badge>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Calendar className="mr-1 inline h-3 w-3" /> Published At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(about.publishedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Calendar className="mr-1 inline h-3 w-3" /> Archived At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(about.archivedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Created At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(about.createdAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Updated At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(about.updatedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Created By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {about.createdBy?.profile?.fullName ||
                    about.createdBy?.name ||
                    about.createdBy?.email ||
                    "N/A"}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Updated By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {about.updatedBy?.profile?.fullName ||
                    about.updatedBy?.name ||
                    about.updatedBy?.email ||
                    "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
