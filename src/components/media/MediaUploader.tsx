"use client";

import Image from "next/image";
import { type ChangeEvent, useMemo, useState } from "react";
import { Library, Loader2, UploadCloud, X } from "lucide-react";
import { mediaApi } from "@/features/media";
import { MediaPicker } from "./MediaPicker";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";

interface MediaUploaderProps {
  label: string;
  value: string | string[] | null | undefined;
  onChange: (value: string | string[] | null) => void;
  folder: string;
  accept?: string;
  multiple?: boolean;
  helperText?: string;
  name?: string;
  altText?: string | null;
  onAltTextChange?: (value: string) => void;
  showAltText?: boolean;
  altTexts?: (string | null)[];
  onAltTextsChange?: (altTexts: (string | null)[]) => void;
}

function isImageUrl(url: string) {
  return /\.(png|jpe?g|webp|gif|avif|bmp|svg)$/i.test(url) || url.includes("image/upload");
}

function isVideoUrl(url: string) {
  return (
    /\.(mp4|webm|ogg|mov|avi|mkv|m4v)$/i.test(url) ||
    url.includes("video/upload") ||
    (url.includes("res.cloudinary.com") && url.includes("/video/"))
  );
}

export function MediaUploader({
  label,
  value,
  onChange,
  folder,
  accept = "image/*",
  multiple = false,
  helperText,
  name,
  altText,
  onAltTextChange,
  showAltText,
  altTexts,
  onAltTextsChange,
}: MediaUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const values = useMemo(() => (Array.isArray(value) ? value : value ? [value] : []), [value]);

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setIsUploading(true);
    try {
      setUploadError(null);
      const response = await mediaApi.upload({ files, folder, altText: altText || undefined });
      const urls = (response.data || []).map((item) => item.url).filter(Boolean);

      if (multiple) {
        onChange([...values, ...urls]);
      } else {
        onChange(urls[0] || null);
      }
      event.target.value = "";
    } catch (error) {
      const message = error instanceof Error ? error.message : "Upload Failed";
      setUploadError(message);
    } finally {
      setIsUploading(false);
    }
  };

  const removeItem = (index: number) => {
    if (!multiple) {
      onChange(null);
      return;
    }
    onChange(values.filter((_, i) => i !== index));
    if (altTexts && onAltTextsChange) {
      onAltTextsChange(altTexts.filter((_, i) => i !== index));
    }
  };

  const updateAltText = (index: number, value: string) => {
    if (!onAltTextsChange) return;
    const next = altTexts ? [...altTexts] : values.map(() => null);
    next[index] = value || null;
    onAltTextsChange(next);
  };

  return (
    <div className="border-border bg-card 3xl:p-7 5xl:p-8 rounded-none border p-4 shadow-xs transition-all duration-200 sm:rounded-lg md:p-6 lg:p-6">
      {}
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-foreground text-sm font-semibold tracking-tight">{label}</div>
          {helperText && (
            <div className="text-muted-foreground/80 mt-1 text-xs leading-relaxed">
              {helperText}
            </div>
          )}
        </div>
        {isUploading && <Loader2 className="text-primary h-4 w-4 animate-spin" />}
      </div>

      {}
      <div className="3xl:gap-5 5xl:gap-6 mt-3 flex flex-wrap items-center gap-2 md:gap-3 lg:gap-4">
        <label className="border-border bg-background text-foreground hover:bg-muted inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-4 text-xs font-medium shadow-xs outline-hidden transition-colors select-none md:text-sm">
          <UploadCloud className="text-muted-foreground group-hover:text-foreground h-4 w-4" />
          {isUploading ? "Uploading" : multiple ? "Upload Files" : "Upload File"}
          <input
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleUpload}
            className="hidden"
            disabled={isUploading}
          />
        </label>

        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="border-border bg-background text-foreground hover:bg-muted inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-4 text-xs font-medium shadow-xs outline-hidden transition-colors select-none md:text-sm"
        >
          <Library className="text-muted-foreground h-4 w-4" />
          <>
            <I18n>Browse Library</I18n>
          </>
        </button>
      </div>

      {}
      {!multiple && showAltText !== false && (!values[0] || !isVideoUrl(values[0])) && (
        <input
          type="text"
          placeholder="Alt Text"
          value={altText || ""}
          onChange={(e) => onAltTextChange?.(e.target.value)}
          maxLength={255}
          className="border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-primary/20 mt-3 block w-full rounded-lg border px-4 py-2 text-xs outline-hidden transition-all focus:ring-1 md:py-3 md:text-sm"
        />
      )}

      {name && !multiple && <input type="hidden" name={name} value={values[0] || ""} readOnly />}

      {}
      {uploadError && (
        <div className="border-destructive/20 bg-destructive/10 text-destructive animate-in fade-in mt-3 rounded-none border px-4 py-3 text-xs font-medium duration-200 sm:rounded-xl md:text-sm">
          {uploadError}
        </div>
      )}

      {}
      {values.length > 0 ? (
        <div
          className={cn(
            "mt-4",
            multiple
              ? "5xl:grid-cols-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5"
              : "max-w-2xl"
          )}
        >
          {values.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className="border-border bg-muted/20 group relative overflow-hidden rounded-none border sm:rounded-xl"
            >
              {isImageUrl(url) ? (
                <div
                  className={cn(
                    "bg-muted/40 relative w-full overflow-hidden",
                    multiple ? "h-32" : "aspect-video"
                  )}
                >
                  <Image
                    src={url}
                    alt={
                      multiple
                        ? altTexts?.[index] || `${label} ${index + 1}`
                        : `${label} ${index + 1}`
                    }
                    fill
                    unoptimized
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-101"
                  />
                </div>
              ) : isVideoUrl(url) ? (
                <video
                  src={url}
                  controls
                  className={cn(
                    "bg-muted w-full",
                    multiple ? "h-32 object-cover" : "aspect-video object-contain"
                  )}
                />
              ) : (
                <div
                  className={cn(
                    "text-muted-foreground flex items-center justify-center p-4 text-xs font-medium break-all",
                    multiple ? "h-32" : "h-48"
                  )}
                >
                  {url}
                </div>
              )}

              {}
              <button
                type="button"
                onClick={() => removeItem(index)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 absolute top-2 right-2 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full shadow-sm outline-hidden transition-all hover:scale-105"
                title="Remove Media"
              >
                <X className="h-4 w-4 stroke-[2.5]" />
              </button>

              {}
              {multiple && showAltText !== false && !isVideoUrl(url) && (
                <div className="border-border bg-card border-t p-2">
                  <input
                    type="text"
                    placeholder={`Alt text for image ${index + 1}`}
                    value={altTexts?.[index] || ""}
                    onChange={(e) => updateAltText(index, e.target.value)}
                    maxLength={255}
                    className="border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 block w-full rounded-lg border px-3 py-2 text-xs outline-hidden transition-all"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : null}

      {}
      {!multiple && !values.length && (
        <div className="border-border bg-muted/10 text-muted-foreground/60 mt-4 flex h-40 items-center justify-center rounded-none border border-dashed text-xs font-medium select-none sm:rounded-xl md:text-sm">
          <I18n>No media selected</I18n>
        </div>
      )}

      {multiple && !values.length && (
        <div className="border-border bg-muted/10 text-muted-foreground/60 mt-4 flex h-32 items-center justify-center rounded-none border border-dashed text-xs font-medium select-none sm:rounded-xl md:text-sm">
          <I18n>No files selected</I18n>
        </div>
      )}

      {multiple &&
        name &&
        values.map((item, index) => (
          <input key={`${name}-${index}`} type="hidden" name={name} value={item} readOnly />
        ))}

      {}
      <MediaPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(urls, selectedAltTexts) => {
          if (multiple) {
            onChange([...values, ...urls]);
          } else {
            onChange(urls[0] || null);
            if (selectedAltTexts?.[0]) {
              onAltTextChange?.(selectedAltTexts[0]);
            }
          }
        }}
        multiple={multiple}
        folder={folder}
      />
    </div>
  );
}
