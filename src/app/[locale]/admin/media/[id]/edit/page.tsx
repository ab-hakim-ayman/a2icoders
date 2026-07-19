"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import { Link } from "@/shared/i18n";
import { useMediaItem, useUpdateMedia } from "@/features/media";
import type { MediaRecord } from "@/features/media";
import { StateScreen } from "@/shared/components/StateScreen";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

function MediaEditForm({ media }: { media: MediaRecord }) {
  const router = useRouter();
  const updateMedia = useUpdateMedia();
  const [altText, setAltText] = useState(media.altText || "");
  const [folder, setFolder] = useState(media.folder || "");
  const [isArchived, setIsArchived] = useState(Boolean(media.isArchived));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await updateMedia.mutateAsync({
      id: media.id,
      data: {
        altText: altText.trim() || null,
        folder: folder.trim() || null,
        isArchived,
      },
    });
    router.push("/admin/media/" + media.id);
  };

  return (
    <div className="ui-admin-section ui-card-hover">
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <label className="text-muted-foreground block text-sm font-medium">
          <I18n>Alt Text</I18n>
          <input
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="border-border bg-background mt-2 block w-full rounded-xl border px-4 py-3 text-sm"
          />
        </label>
        <label className="text-muted-foreground block text-sm font-medium md:col-span-2">
          <I18n>Folder</I18n>
          <input
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            className="border-border bg-background mt-2 block w-full rounded-xl border px-4 py-3 text-sm"
          />
        </label>
        <label className="text-muted-foreground inline-flex items-center gap-3 text-sm md:col-span-2">
          <input
            type="checkbox"
            checked={isArchived}
            onChange={(e) => setIsArchived(e.target.checked)}
            className="border-border text-primary h-4 w-4 rounded focus:ring-blue-500"
          />
          <>
            <I18n>Archived</I18n>
          </>
        </label>
        <div className="flex justify-end md:col-span-2">
          <button
            type="submit"
            disabled={updateMedia.isPending}
            className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            <>
              <I18n>Save</I18n>
            </>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function EditMediaPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id || "";
  const { data: media, isLoading, error } = useMediaItem(id);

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
        eyebrow={<I18n>Edit Media</I18n>}
        title={<I18n>Edit Media File</I18n>}
        description={<I18n>Update the media file details and metadata.</I18n>}
        actions={
          <Link
            href={"/admin/media/" + id}
            className="border-border/70 bg-surface-elevated text-foreground hover:border-border-strong ui-card-hover inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <>
              <I18n>Back</I18n>
            </>
          </Link>
        }
      />
      <MediaEditForm key={media.id} media={media} />
    </div>
  );
}
