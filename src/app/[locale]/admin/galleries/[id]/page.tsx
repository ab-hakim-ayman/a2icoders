"use client";

import { useParams } from "next/navigation";
import { Link, useRouter } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { useGallery, useDeleteGallery } from "@/features/gallery";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  BookOpen,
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
  FileText,
} from "lucide-react";
import Image from "next/image";
import I18n from "@/shared/components/I18n";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function GalleryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useGallery(id);
  const deleteGallery = useDeleteGallery();

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading gallery details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load gallery" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Gallery not found" compact />;

  const gallery = data.data;

  const handleDelete = async () => {
    if (!confirm("Delete this gallery permanently?")) return;
    await deleteGallery.mutateAsync(id);
    router.push("/admin/galleries");
  };

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BookOpen}
        eyebrow={<I18n>Gallery Details</I18n>}
        title={<>{gallery.title}</>}
        description={gallery.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/galleries/${gallery.id}/edit`}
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
              href="/admin/galleries"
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
            <StatusBadge status={gallery.status as any} />
            <Badge variant="secondary" className="border-border bg-muted/60">
              <ImageIcon className="mr-1 h-3 w-3" /> {gallery.items?.length || 0} items
            </Badge>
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
                <dd className="text-foreground mt-1 truncate font-mono text-xs" title={gallery.id}>
                  {gallery.id}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Hash className="h-3 w-3" /> Slug
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {gallery.slug}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <FileText className="h-3 w-3" /> Title
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {gallery.title}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <FileText className="h-3 w-3" /> Short Description
                </dt>
                <dd className="text-foreground mt-1 line-clamp-2 text-sm">
                  {gallery.shortDesc || "N/A"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  Order
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">{gallery.order}</dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <ImageIcon className="h-3 w-3" /> Items Count
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {gallery.items?.length || 0}
                </dd>
              </div>
            </div>
          </div>

          {/* Content */}
          {!!gallery.contentJson && (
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

          {/* Gallery Items */}
          {gallery.items && gallery.items.length > 0 && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <ImageIcon className="text-primary/70 h-4 w-4" />
                <I18n>Gallery Items</I18n>
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {gallery.items.map((item: any) => (
                  <div
                    key={item.id}
                    className="border-border bg-muted/20 overflow-hidden rounded-xl border"
                  >
                    {item.image ? (
                      <div className="relative aspect-square w-full">
                        <Image
                          src={item.image}
                          alt={item.title || ""}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="text-muted-foreground flex aspect-square w-full items-center justify-center text-xs">
                        <I18n>No image</I18n>
                      </div>
                    )}
                    {item.title && (
                      <div className="border-border border-t px-3 py-2">
                        <p className="text-foreground truncate text-xs font-semibold">
                          {item.title}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="w-full space-y-6">
          {/* Media */}
          {gallery.coverImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Cover Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={gallery.coverImage}
                  alt={gallery.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {gallery.ogImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <Eye className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={gallery.ogImage}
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
                  Published At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(gallery.publishedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  Archived At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(gallery.archivedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Created At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(gallery.createdAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Updated At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(gallery.updatedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Created By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {gallery.createdBy?.profile?.fullName ||
                    gallery.createdBy?.name ||
                    gallery.createdBy?.email ||
                    "N/A"}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Updated By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {gallery.updatedBy?.profile?.fullName ||
                    gallery.updatedBy?.name ||
                    gallery.updatedBy?.email ||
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
