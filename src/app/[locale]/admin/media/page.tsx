"use client";

import { useMemo } from "react";
import { type MediaSort } from "@/features/media";
import { Filter, ImageIcon, Search, UploadCloud } from "lucide-react";
import { Select, Pagination } from "@/shared/components";
import {
  MediaList,
  useMedia,
  useMediaStore,
  useUploadMedia,
} from "@/features/media";
import { MediaUploadForm } from "@/components/media/MediaUploadForm";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminMediaPage() {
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

  const statusText = useMemo(() => {
    if (isLoading) return "Loading";
    if (error) return "Load Failed";
    return items.length ? "Results" : "Empty";
  }, [error, isLoading, items.length]);

  return (
    <div className="ui-admin-page ui-reveal-up">
      <div className="ui-admin-container">
        <AdminPageHeader
          icon={ImageIcon}
          eyebrow={<I18n>Eyebrow</I18n>}
          title={<I18n>Title</I18n>}
          description={<I18n>Description</I18n>}
          actions={
            <>
              <a
                href="#upload"
                className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
              >
                <UploadCloud className="h-4 w-4" />
                <>
                  <I18n>Upload</I18n>
                </>
              </a>
              <span className="bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
                <Filter className="h-3.5 w-3.5" />
                {statusText}
              </span>
            </>
          }
        />
      </div>

      <div id="upload" className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-4">
          <div className="ui-admin-section ui-card-hover">
            <h2 className="text-foreground text-lg font-semibold">
              <>
                <I18n>Filters</I18n>
              </>
            </h2>
            <div className="ui-filter-grid mt-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-muted-foreground block text-sm font-medium">
                  <>
                    <I18n>Search</I18n>
                  </>
                </span>
                <div className="relative mt-2">
                  <Search className="ui-field-icon" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border-border/70 bg-card/40 text-foreground placeholder:text-muted-foreground/60 hover:bg-card/70 hover:border-primary/30 focus:ring-primary/10 shadow-3xs block h-12 w-full rounded-xl border px-4 pl-11 text-sm backdrop-blur-md transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Search media..."
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-muted-foreground block text-sm font-medium">
                  <>
                    <I18n>Folder</I18n>
                  </>
                </span>
                <div className="relative mt-2">
                  <Filter className="ui-field-icon" />
                  <input
                    value={folder}
                    onChange={(e) => setFolder(e.target.value)}
                    className="border-border/70 bg-card/40 text-foreground placeholder:text-muted-foreground/60 hover:bg-card/70 hover:border-primary/30 focus:ring-primary/10 shadow-3xs block h-12 w-full rounded-xl border px-4 pl-11 text-sm backdrop-blur-md transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="e.g. a2icoders/media"
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-muted-foreground block text-sm font-medium">
                  <>
                    <I18n>Provider</I18n>
                  </>
                </span>
                <div className="relative mt-2">
                  <Filter className="ui-field-icon" />
                  <Select
                    ariaLabel="Filter media by provider"
                    value={provider}
                    onValueChange={(value) => setProvider(value as "" | "CLOUDINARY")}
                    className="w-full pl-11"
                    options={[
                      { value: "", label: "All" },
                      { value: "CLOUDINARY", label: "CLOUDINARY" },
                    ]}
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-muted-foreground block text-sm font-medium">
                  <>
                    <I18n>Resource Type</I18n>
                  </>
                </span>
                <div className="relative mt-2">
                  <Filter className="ui-field-icon" />
                  <Select
                    ariaLabel="Filter media by resource type"
                    value={resourceType}
                    onValueChange={(value) =>
                      setResourceType(
                        value as "" | "IMAGE" | "VIDEO" | "AUDIO" | "DOCUMENT" | "OTHER"
                      )
                    }
                    className="w-full pl-11"
                    options={[
                      { value: "", label: "All" },
                      { value: "IMAGE", label: "IMAGE" },
                      { value: "VIDEO", label: "VIDEO" },
                      { value: "AUDIO", label: "AUDIO" },
                      { value: "DOCUMENT", label: "DOCUMENT" },
                      { value: "OTHER", label: "OTHER" },
                    ]}
                  />
                </div>
              </label>
            </div>
            <div className="ui-filter-grid mt-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-muted-foreground block text-sm font-medium">
                  <>
                    <I18n>Sort</I18n>
                  </>
                </span>
                <Select
                  ariaLabel="Sort media"
                  value={sort}
                  onValueChange={(value) => setSort(value as MediaSort)}
                  className="mt-2 w-full"
                  options={[
                    { value: "createdAt_desc", label: "Newest" },
                    { value: "createdAt_asc", label: "Oldest" },
                    { value: "filename_asc", label: "Filename Asc" },
                    { value: "filename_desc", label: "Filename Desc" },
                    { value: "resourceType_asc", label: "Type Asc" },
                    { value: "resourceType_desc", label: "Type Desc" },
                  ]}
                />
              </label>
              <label className="block">
                <span className="text-muted-foreground block text-sm font-medium">
                  <>
                    <I18n>Page Size</I18n>
                  </>
                </span>
                <Select
                  ariaLabel="Media page size"
                  value={String(limit)}
                  onValueChange={(value) => setLimit(Number(value))}
                  className="mt-2 w-full"
                  options={[12, 24, 48].map((value) => ({
                    value: String(value),
                    label: String(value),
                  }))}
                />
              </label>
            </div>
          </div>

          <div className="ui-admin-section ui-card-hover">
            <MediaUploadForm
              onSubmit={handleUpload}
              isSubmitting={uploadMedia.isPending}
              submitLabel="Upload"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-muted-foreground flex items-center justify-between gap-3 text-sm font-medium">
            <span>
              {pagination ? (
                <>
                  Showing {items.length} of {pagination.total} results
                </>
              ) : (
                statusText
              )}
            </span>
            {pagination && (
              <span>
                Page {pagination.page} of {pagination.totalPages}
              </span>
            )}
          </div>
          {isLoading && (
            <div className="border-border bg-card text-muted-foreground ui-card-hover rounded-none sm:rounded-lg border p-4 text-sm shadow-xs">
              <>
                <I18n>Loading</I18n>
              </>
            </div>
          )}
          {error && (
            <div className="border-destructive/20 bg-destructive/10 text-destructive rounded-none sm:rounded-xl border p-4 text-sm shadow-xs transition-shadow hover:shadow-md">
              <>
                <I18n>Load Failed</I18n>
              </>
            </div>
          )}
          {!isLoading && !error && items.length > 0 && <MediaList items={items} />}
          {!isLoading && !error && items.length === 0 && (
            <div className="border-border bg-card text-muted-foreground ui-card-hover rounded-none sm:rounded-lg border p-4 text-sm shadow-xs">
              <>
                <I18n>Empty</I18n>
              </>
            </div>
          )}
          {pagination && (
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setPage}
            />
          )}
        </div>
      </div>
    </div>
  );
}
