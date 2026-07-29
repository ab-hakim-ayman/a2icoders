"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, Save, ImageIcon } from "lucide-react";

import { useMediaItem, useUpdateMedia } from "@/features/media";
import type { MediaRecord } from "@/features/media";
import { Button } from "@/components/ui/button";
import { StateScreen } from "@/shared/components/StateScreen";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import I18n from "@/shared/components/I18n";

function MediaEditForm({ media }: { media: MediaRecord }) {
  const router = useRouter();
  const locale = useLocale();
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
    router.push(`/${locale}/admin/media/${media.id}`);
  };

  return (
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
        <I18n>Archived</I18n>
      </label>
      <div className="flex justify-end md:col-span-2">
        <Button
          type="submit"
          disabled={updateMedia.isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
        >
          <Save className="mr-2 h-4 w-4" />
          <I18n>Save</I18n>
        </Button>
      </div>
    </form>
  );
}

export default function EditMediaPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id || "";
  const locale = useLocale();
  const { data: media, isLoading, error } = useMediaItem(id);

  if (isLoading) {
    return <StateScreen state="loading" title="Loading media editor..." compact />;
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
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={ImageIcon}
        eyebrow={<I18n>Edit Record</I18n>}
        title={<I18n>Edit Media File</I18n>}
        description={<I18n>Update the media file details and metadata.</I18n>}
        actions={
          <Link href={`/${locale}/admin/media/${id}`}>
            <Button
              variant="outline"
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </Link>
        }
      />
      <MediaEditForm key={media.id} media={media} />
    </div>
  );
}
