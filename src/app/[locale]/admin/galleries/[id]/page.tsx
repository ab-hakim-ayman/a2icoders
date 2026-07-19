import { BookOpen, CalendarDays, ImageIcon, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { galleryService } from "@/features/gallery/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewGalleryPage({ params }: PageProps) {
  const { locale, id } = await params;

  let gallery;
  try {
    gallery = await galleryService.getById(id);
  } catch {
    notFound();
  }

  if (!gallery) {
    return <StateScreen state="notFound" title="Gallery record not found" compact />;
  }

  const meta = [
    ["Slug", gallery.slug],
    ["Order", String(gallery.order)],
    ["Items", String(gallery.items?.length || 0)],
    ["Published", gallery.status === "PUBLISHED" ? "Yes" : "No"],
    ["Featured", gallery.status === "PUBLISHED" ? "Yes" : "No"],
    ["Archived", gallery.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created", new Date(gallery.createdAt).toLocaleString()],
    ["Updated", new Date(gallery.updatedAt).toLocaleString()],
    [
      "Created by",
      gallery.createdBy?.profile?.fullName ||
        gallery.createdBy?.name ||
        gallery.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      gallery.updatedBy?.profile?.fullName ||
        gallery.updatedBy?.name ||
        gallery.updatedBy?.email ||
        "N/A",
    ],
    ["Published At", gallery.publishedAt ? new Date(gallery.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BookOpen}
        eyebrow={<I18n>Gallery Details</I18n>}
        title={<>{gallery.title}</>}
        description={gallery.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/galleries/${gallery.id}/edit`}
              className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-5 font-semibold shadow-sm"
            >
              <Pencil className="mr-2 h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin/galleries"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={gallery.status as any} />
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          {gallery.coverImage && (
            <Card className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Cover Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-64 w-full sm:h-72">
                <Image
                  src={gallery.coverImage}
                  alt={gallery.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <div className="text-muted-foreground border-border/50 flex flex-wrap items-center gap-4 border-b pb-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(gallery.createdAt).toLocaleDateString()}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ImageIcon className="h-3.5 w-3.5" />
                  {gallery.items?.length || 0} <I18n>items</I18n>
                </span>
              </div>

              {gallery.items && gallery.items.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {gallery.items.map((item) => (
                    <div
                      key={item.id}
                      className="border-border/60 bg-muted/20 overflow-hidden rounded-none sm:rounded-xl border"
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
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
