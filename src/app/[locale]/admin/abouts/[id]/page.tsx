"use client";

import { useAbout, useDeleteAbout } from "@/features/about";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { useRouter } from "@/shared/i18n";
import { FileText } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";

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

  const config: DetailEngineConfig<typeof about> = {
    titleKey: "title",
    subtitleKey: "shortDesc",
    statusKey: "status",
    headerIcon: FileText,
    eyebrow: "About Details",
    actions: {
      editHref: `/admin/abouts/${about.id}/edit`,
      backHref: "/admin/abouts",
      onDelete: handleDelete,
      isDeleting: deleteAbout.isPending,
    },
    mainSections: [
      {
        title: "Overview",
        fields: [
          { label: "Key Identifier", key: "key", type: "text", gridSpan: 12 },
        ],
      },
      {
        title: "Content",
        fields: [
          {
            label: "Main Content",
            key: "contentJson",
            type: "editor",
            editorVariant: "about",
            gridSpan: 12,
          },
        ],
      },
      {
        title: "Gallery",
        fields: [
          {
            label: "Gallery Images",
            key: "galleryImages",
            type: "custom",
            gridSpan: 12,
            render: (rec) => {
              if (!rec.galleryImages || rec.galleryImages.length === 0) {
                return (
                  <span className="text-muted-foreground/40 text-xs italic">
                    No gallery images available
                  </span>
                );
              }
              return (
                <div className="grid gap-4 sm:grid-cols-2">
                  {rec.galleryImages.map((url: string, index: number) => (
                    <div key={url} className="border-border overflow-hidden rounded-xl border">
                      <div className="relative aspect-video w-full">
                        <Image
                          src={url}
                          alt={`${rec.title} gallery ${index + 1}`}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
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
          { label: "Hero Image", key: "heroImage", type: "media", gridSpan: 12 },
          { label: "OG Image", key: "ogImage", type: "media", gridSpan: 12 },
        ],
      },
      {
        title: "Activity & Audit Trail",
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

  return <DetailEngine data={about} config={config as any} />;
}
