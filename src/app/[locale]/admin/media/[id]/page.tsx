"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  PencilLine,
  ImageIcon,
  FileVideo,
  FileAudio,
  File,
  Folder,
  Hash,
  Ruler,
  Clock,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link } from "@/shared/i18n";
import { useDeleteMedia, useMediaItem } from "@/features/media";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

function formatFileSize(bytes: number | null | undefined) {
  if (bytes == null) return "N/A";
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${size.toFixed(1)} ${units[unitIndex]}`;
}

function resourceIcon(resourceType: string | undefined) {
  switch (resourceType) {
    case "IMAGE":
      return <ImageIcon className="h-4 w-4" />;
    case "VIDEO":
      return <FileVideo className="h-4 w-4" />;
    case "AUDIO":
      return <FileAudio className="h-4 w-4" />;
    default:
      return <File className="h-4 w-4" />;
  }
}

export default function AdminMediaDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id || "";
  const { data: media, isLoading, isPending, error } = useMediaItem(id);
  const deleteMedia = useDeleteMedia();

  const handleArchive = async () => {
    if (!media) return;
    if (confirm("Are you sure you want to archive this media?")) {
      await deleteMedia.mutateAsync(media.id);
      router.push("/admin/media");
    }
  };

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading media details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load media" compact />;
  if (!media) return <StateScreen state="notFound" title="Media not found" compact />;

  const overview = [
    { label: "ID", value: media.id },
    { label: "URL", value: media.url },
    { label: "Provider", value: media.provider },
    { label: "Resource Type", value: media.resourceType },
    { label: "Provider Asset ID", value: media.providerAssetId },
  ];

  const fileDetails = [
    { label: "Original Filename", value: media.originalFilename || "N/A" },
    { label: "MIME Type", value: media.mimeType || "N/A" },
    { label: "File Size", value: formatFileSize(media.fileSize) },
    { label: "Width", value: media.width != null ? `${media.width}px` : "N/A" },
    { label: "Height", value: media.height != null ? `${media.height}px` : "N/A" },
    { label: "Duration", value: media.duration != null ? `${media.duration.toFixed(2)}s` : "N/A" },
    { label: "Folder", value: media.folder || "N/A" },
  ];

  const accessibility = [{ label: "Alt Text", value: media.altText || "N/A" }];

  const activity = [
    { label: "Is Archived", value: media.isArchived ? "Yes" : "No" },
    { label: "Archived At", value: formatDate(media.archivedAt) },
    { label: "Created By ID", value: media.createdById || "N/A" },
    { label: "Updated By ID", value: media.updatedById || "N/A" },
    { label: "Created At", value: formatDate(media.createdAt) },
    { label: "Updated At", value: formatDate(media.updatedAt) },
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={resourceIcon(media.resourceType).type}
        eyebrow={<I18n>Media Details</I18n>}
        title={<>{media.originalFilename || media.providerAssetId || "Media"}</>}
        actions={
          <>
            <Link href={"/admin/media/" + media.id + "/edit"}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <PencilLine className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={handleArchive}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
            >
              <I18n>Archive</I18n>
            </Button>
            <Link href="/admin/media">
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
            <Badge
              variant="secondary"
              className="border-border bg-muted/60 rounded-full px-3 py-0.5 font-medium"
            >
              {media.resourceType}
            </Badge>
            {media.isArchived && (
              <Badge
                variant="outline"
                className="rounded-full border-amber-500/20 bg-amber-500/10 px-3 py-0.5 text-amber-500"
              >
                <I18n>Archived</I18n>
              </Badge>
            )}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RecordMetadataCard title="File Details" cols={2} items={fileDetails} />

          <RecordMetadataCard title="Accessibility" items={accessibility} />

          {media.resourceType === "IMAGE" && media.url && (
            <Card className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Preview</I18n>
              </div>
              <div className="bg-muted/20 relative flex items-center justify-center p-4">
                <Image
                  src={media.url}
                  alt={media.altText || media.originalFilename || "Media preview"}
                  width={media.width || 400}
                  height={media.height || 300}
                  unoptimized
                  className="max-h-96 w-auto rounded-lg object-contain shadow-md"
                />
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="p-6">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <Ruler className="text-primary/70 h-4 w-4" />
                <I18n>Dimensions</I18n>
              </h3>
              <div className="space-y-2 text-xs">
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    <I18n>Width</I18n>
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {media.width != null ? `${media.width}px` : "N/A"}
                  </span>
                </div>
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    <I18n>Height</I18n>
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {media.height != null ? `${media.height}px` : "N/A"}
                  </span>
                </div>
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    <I18n>Duration</I18n>
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {media.duration != null ? `${media.duration.toFixed(2)}s` : "N/A"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <RecordMetadataCard title="Activity" items={activity} />
        </div>
      </div>
    </div>
  );
}
