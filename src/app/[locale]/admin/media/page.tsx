"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { type MediaSort } from "@/features/media";
import { ImageIcon, UploadCloud, Trash2, ShieldAlert } from "lucide-react";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { ColumnConfig } from "@/shared/components/tables/data-table-engine.types";
import { useMedia, useMediaStore, useUploadMedia } from "@/features/media";
import { MediaUploadForm } from "@/components/media/MediaUploadForm";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import type { MediaRecord } from "@/features/media/types/media.types";

export default function AdminMediaPage() {
  const router = useRouter();

  const {
    page,
    limit,
    search,
    sort,
    provider,
    resourceType,
    folder,
    setPage,
    setLimit,
    setSearch,
    setSort,
    setProvider,
    setResourceType,
    setFolder,
    setSelectedMediaId,
  } = useMediaStore();

  const { data, isLoading, error } = useMedia({
    page,
    limit,
    search: search || undefined,
    sort,
    provider: provider || undefined,
    resourceType: resourceType || undefined,
    folder: folder || undefined,
    isArchived: undefined,
  });

  const uploadMedia = useUploadMedia();
  const items = data?.data || [];
  const pagination = data?.pagination;

  const handleUpload = async (input: Parameters<typeof uploadMedia.mutateAsync>[0]) => {
    await uploadMedia.mutateAsync(input);
    setSelectedMediaId(null);
  };

  // 🎯 DataTable Engine Column Definition
  const columns: ColumnConfig<MediaRecord>[] = [
    {
      key: "url",
      header: "Preview",
      type: "image",
    },
    {
      key: "originalFilename",
      header: "Filename",
      sortable: true,
      render: (media) => (
        <div className="flex flex-col min-w-[180px]">
          <span className="font-semibold text-foreground truncate text-xs">
            {media.originalFilename || media.providerAssetId}
          </span>
          <span className="text-[11px] text-muted-foreground truncate">
            {media.folder || "root"}
          </span>
        </div>
      ),
    },
    {
      key: "resourceType",
      header: "Type",
      type: "badge",
      sortable: true,
    },
    {
      key: "provider",
      header: "Provider",
      type: "badge",
    },
    {
      key: "fileSize",
      header: "Size",
      render: (media) => (
        <span className="font-mono text-xs text-muted-foreground">
          {media.fileSize ? `${Math.round(media.fileSize / 1024)} KB` : "—"}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "Uploaded At",
      type: "datetime",
      sortable: true,
    },
  ];

  return (
    <div className="w-full space-y-6 p-4 sm:p-6 lg:p-8 select-none">
      {/* 🚀 Vercel Grade Admin Header Banner */}
      <AdminPageBanner
        icon={ImageIcon}
        eyebrow={<I18n>Asset Manager</I18n>}
        title={<I18n>Media Library</I18n>}
        description={
          <I18n>
            Manage, filter, and upload Cloudinary assets using full DataTable capabilities.
          </I18n>
        }
        actions={
          <a
            href="#upload-section"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 items-center gap-2 rounded-xl px-4 text-xs font-bold shadow-2xs transition-all"
          >
            <UploadCloud className="h-4 w-4" />
            <I18n>Upload Asset</I18n>
          </a>
        }
      />

      {/* Main Grid: Upload Form (Top/Side) & DataTable Engine (Main) */}
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] items-start">
        {/* Upload Form Box */}
        <div id="upload-section" className="border border-border/80 bg-card/60 backdrop-blur-md rounded-2xl p-5 shadow-2xs">
          <MediaUploadForm
            onSubmit={handleUpload}
            isSubmitting={uploadMedia.isPending}
            submitLabel="Upload Asset"
          />
        </div>

        {/* 🟢 Reusable DataTable Engine Integration */}
        <div className="border border-border/80 bg-card/60 backdrop-blur-md rounded-2xl p-5 shadow-2xs space-y-4">
          <DataTableEngine
            data={items}
            columns={columns}
            searchKey="originalFilename"
            searchPlaceholder="Search media by filename..."
            isLoading={isLoading}
            pageCount={pagination?.totalPages || 1}
            currentPage={pagination?.page || 1}
            onPageChange={(p) => setPage(p)}
            onView={(media) => router.push(`/admin/media/${media.id}`)}
            onDelete={(media) => {
              if (confirm("Are you sure you want to delete this media?")) {
                // Delete handler logic
              }
            }}
            filters={[
              {
                key: "resourceType",
                placeholder: "Type",
                options: [
                  { label: "IMAGE", value: "IMAGE" },
                  { label: "VIDEO", value: "VIDEO" },
                  { label: "AUDIO", value: "AUDIO" },
                  { label: "DOCUMENT", value: "DOCUMENT" },
                ],
              },
              {
                key: "provider",
                placeholder: "Provider",
                options: [{ label: "CLOUDINARY", value: "CLOUDINARY" }],
              },
            ]}
            bulkActions={[
              {
                label: "Delete Selected",
                variant: "destructive",
                icon: <Trash2 className="h-3.5 w-3.5" />,
                onClick: (selected) => {
                  console.log("Bulk delete selected:", selected);
                },
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}