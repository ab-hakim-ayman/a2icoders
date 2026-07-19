"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, UploadCloud } from "lucide-react";
import { Link } from "@/shared/i18n";
import { useUploadMedia } from "@/features/media";
import { MediaUploadForm } from "@/components/media/MediaUploadForm";
import { StateScreen } from "@/shared/components/StateScreen";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateMediaPage() {
  const router = useRouter();
  const uploadMedia = useUploadMedia();

  const handleSubmit = async (input: Parameters<typeof uploadMedia.mutateAsync>[0]) => {
    await uploadMedia.mutateAsync(input);
    router.push("/admin/media");
  };

  return (
    <div className="ui-admin-page ui-reveal-up">
      <div className="ui-admin-container">
        <AdminPageHeader
          eyebrow={<I18n>Eyebrow</I18n>}
          title={<I18n>Upload Title</I18n>}
          description={<I18n>Upload Description</I18n>}
          actions={
            <Link
              href="/admin/media"
              className="border-border/70 bg-surface-elevated text-foreground hover:border-border-strong ui-card-hover inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" />
              <>
                <I18n>Back</I18n>
              </>
            </Link>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] 3xl:grid-cols-5 5xl:grid-cols-8">
          <div className="ui-admin-section ui-card-hover">
            <div className="flex items-center gap-3">
              <span className="bg-primary-subtle text-primary border-primary/20 inline-flex h-11 w-11 items-center justify-center rounded-none sm:rounded-xl border shadow-sm">
                <UploadCloud className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-foreground text-lg font-semibold">
                  <>
                    <I18n>Upload Title</I18n>
                  </>
                </h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  <>
                    <I18n>Upload Hint</I18n>
                  </>
                </p>
              </div>
            </div>
            <div className="border-border/80 bg-muted/70 text-muted-foreground /70 mt-6 rounded-none sm:rounded-xl border p-4 text-sm">
              <>
                <I18n>Multiple Files Note</I18n>
              </>
            </div>
          </div>

          <MediaUploadForm
            onSubmit={handleSubmit}
            isSubmitting={uploadMedia.isPending}
            submitLabel="Upload"
          />
        </div>
      </div>
    </div>
  );
}
