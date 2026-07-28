"use client";

import { useGallery, useDeleteGallery } from "@/features/gallery";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";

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

  const config: DetailEngineConfig<typeof gallery> = {
    titleKey: "title",
    subtitleKey: "shortDesc",
    statusKey: "status",
    headerIcon: BookOpen,
    eyebrow: "Gallery Details",
    actions: {
      editHref: `/admin/galleries/${gallery.id}/edit`,
      backHref: "/admin/galleries",
      onDelete: handleDelete,
      isDeleting: deleteGallery.isPending,
    },
    mainSections: [
      {
        title: "Overview",
        fields: [
          { label: "Slug", key: "slug", type: "text", gridSpan: 6 },
          { label: "Display Order", key: "order", type: "text", gridSpan: 6 },
          {
            label: "Main Content",
            key: "contentJson",
            type: "custom",
            gridSpan: 12,
            render: (rec) =>
              rec.contentJson ? (
                <span className="text-foreground text-sm font-medium">
                  Rich content description available.
                </span>
              ) : (
                <span className="text-muted-foreground/40 text-sm italic">
                  No rich content description configured.
                </span>
              ),
          },
        ],
      },
      {
        title: "Gallery Items",
        fields: [
          {
            label: "Items Grid",
            key: "items",
            type: "custom",
            gridSpan: 12,
            render: (rec) => {
              if (!rec.items || rec.items.length === 0) {
                return (
                  <span className="text-muted-foreground/40 text-xs italic">
                    No gallery items available
                  </span>
                );
              }
              return (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {rec.items.map((item: any) => (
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
                          No image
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
              );
            },
          },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Visual Assets",
        fields: [
          { label: "Cover Image", key: "coverImage", type: "media", gridSpan: 12 },
          { label: "OG Image", key: "ogImage", type: "media", gridSpan: 12 },
        ],
      },
      {
        title: "Activity & History",
        fields: [
          { label: "Published At", key: "publishedAt", type: "datetime", gridSpan: 12 },
          { label: "Archived At", key: "archivedAt", type: "datetime", gridSpan: 12 },
          { label: "Created At", key: "createdAt", type: "datetime", gridSpan: 12 },
          { label: "Updated At", key: "updatedAt", type: "datetime", gridSpan: 12 },
          {
            label: "Created By",
            key: "createdBy",
            type: "custom",
            gridSpan: 12,
            render: (rec) =>
              rec.createdBy?.profile?.fullName ||
              rec.createdBy?.name ||
              rec.createdBy?.email ||
              "—",
          },
          {
            label: "Updated By",
            key: "updatedBy",
            type: "custom",
            gridSpan: 12,
            render: (rec) =>
              rec.updatedBy?.profile?.fullName ||
              rec.updatedBy?.name ||
              rec.updatedBy?.email ||
              "—",
          },
        ],
      },
    ],
  };

  return <DetailEngine data={gallery} config={config as any} />;
}
