"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, PencilLine } from "lucide-react";
import { Link } from "@/shared/i18n";
import { MediaDetail, useDeleteMedia, useMediaItem } from "@/features/media";
import { StateScreen } from "@/shared/components/StateScreen";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminMediaDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id || "";
  const { data: media, isLoading, error } = useMediaItem(id);
  const deleteMedia = useDeleteMedia();

  const handleArchive = async () => {
    if (!media) return;
    if (confirm("Are you sure you want to archive this media?")) {
      await deleteMedia.mutateAsync(media.id);
      router.push("/admin/media");
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading" compact />;
  }

  if (error || !media) {
    return (
      <StateScreen
        state={error ? "error" : "notFound"}
        title={error ? "Failed to load media" : "Media not found"}
        compact
      />
    );
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom py-4 sm:py-10">
      <AdminPageHeader
        title={<I18n>Media Detail</I18n>}
        actions={
          <>
            <Link
              href="/admin/media"
              className="border-border/70 bg-surface-elevated text-foreground hover:border-border-strong ui-card-hover inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" />
              <>
                <I18n>Back</I18n>
              </>
            </Link>
            <Link
              href={"/admin/media/" + media.id + "/edit"}
              className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
            >
              <PencilLine className="h-4 w-4" />
              <>
                <I18n>Edit</I18n>
              </>
            </Link>
            <button
              onClick={handleArchive}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 ui-card-hover inline-flex items-center justify-center rounded-full px-3 py-2.5 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50"
            >
              <>
                <I18n>Archive</I18n>
              </>
            </button>
          </>
        }
      />
      <MediaDetail media={media} />
    </div>
  );
}
