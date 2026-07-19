"use client";
import Image from "next/image";
import { FileText, ImageIcon, PlayCircle } from "lucide-react";
import { RecordMetadataCard } from "@/shared/components";
import type { MediaRecord } from "../types/media.types";
import I18n from "@/shared/components/I18n";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

function Icon({ type }: { type: string }) {
  if (type === "IMAGE") return <ImageIcon className="h-4 w-4" />;
  if (type === "VIDEO") return <PlayCircle className="h-4 w-4" />;
  return <FileText className="h-4 w-4" />;
}

function CopyUrlButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      type="button"
      className="border-border bg-card hover:bg-muted text-foreground inline-flex items-center gap-1.5 rounded-none sm:rounded-lg border px-2.5 py-1 text-xs font-medium shadow-xs transition-colors"
      title="Copy direct Cloudinary URL"
    >
      {copied ? (
        <Check className="text-success h-3 w-3" />
      ) : (
        <Copy className="text-muted-foreground h-3 w-3" />
      )}
      {copied ? <I18n>Copied!</I18n> : <I18n>Copy URL</I18n>}
    </button>
  );
}

export function MediaDetail({ media }: { media: MediaRecord }) {
  const meta = [
    ["Provider", media.provider],
    ["Resource type", media.resourceType],
    ["Public ID", media.providerAssetId],
    ["Folder", media.folder || "root"],
    ["File name", media.originalFilename || "N/A"],
    ["Mime type", media.mimeType || "N/A"],
    ["File size", media.fileSize ? `${Math.round(media.fileSize / 1024)} KB` : "N/A"],
    ["Width", media.width ? String(media.width) : "N/A"],
    ["Height", media.height ? String(media.height) : "N/A"],
    ["Duration", media.duration ? `${media.duration.toFixed(2)}s` : "N/A"],
    ["Alt", media.altText || "N/A"],
    [
      "Created by",
      media.createdBy?.profile?.fullName ||
        media.createdBy?.name ||
        media.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      media.updatedBy?.profile?.fullName ||
        media.updatedBy?.name ||
        media.updatedBy?.email ||
        "N/A",
    ],
    ["Archived", media.isArchived ? "Yes" : "No"],
  ];
  return (
    <div className="space-y-6">
      {" "}
      <div className="border-border bg-card rounded-none sm:rounded-lg border p-6 shadow-xs sm:p-8">
        {" "}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          {" "}
          <div className="container-custom">
            {" "}
            <p className="text-primary mb-2 text-xs font-semibold tracking-[0.18em] uppercase">
              <I18n>Media details</I18n>
            </p>{" "}
            <div className="flex items-center gap-3">
              {" "}
              <span className="bg-info/10 text-info border-info/20 inline-flex h-11 w-11 items-center justify-center rounded-none sm:rounded-lg border">
                <Icon type={media.resourceType} />
              </span>{" "}
              <div>
                {" "}
                <h1 className="text-foreground text-3xl font-semibold tracking-tighter">
                  {media.originalFilename || media.providerAssetId}
                </h1>{" "}
                <div className="mt-2 flex items-center gap-3">
                  <p className="text-foreground text-sm">
                    <I18n>Cloudinary asset library entry</I18n>
                  </p>{" "}
                  <CopyUrlButton url={media.url} />
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className="flex flex-wrap gap-3">
            {" "}
            <span
              className={
                media.isArchived
                  ? "bg-muted/50 text-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                  : "bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium"
              }
            >
              {media.isArchived ? "Archived" : "Active"}
            </span>{" "}
            <span className="bg-muted/50 text-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
              {media.resourceType}
            </span>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] xl:gap-8 3xl:gap-10 3xl:grid-cols-5 5xl:grid-cols-8">
        {" "}
        <div className="space-y-6">
          {" "}
          <div className="border-border bg-card ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-xs">
            {" "}
            <div className="border-border text-muted-foreground flex items-center gap-2 border-b px-6 py-4 text-sm font-medium">
              <Icon type={media.resourceType} />
              <I18n>Preview</I18n>
            </div>{" "}
            {media.resourceType === "IMAGE" ? (
              <Image
                src={media.url}
                alt={media.altText || media.originalFilename || "Media"}
                width={1600}
                height={1000}
                unoptimized
                className="bg-background h-112 w-full object-contain"
              />
            ) : media.resourceType === "VIDEO" ? (
              <video src={media.url} controls className="bg-background h-112 w-full" />
            ) : (
              <div className="bg-muted text-muted-foreground flex h-112 items-center justify-center">
                {" "}
                <div className="text-center">
                  {" "}
                  <FileText className="mx-auto h-12 w-12" />{" "}
                  <p className="mt-4 text-sm">{media.originalFilename || "File asset"}</p>{" "}
                  <a
                    href={media.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary mt-4 inline-flex hover:underline"
                  >
                    <I18n>Open file</I18n>
                  </a>{" "}
                </div>{" "}
              </div>
            )}{" "}
          </div>{" "}
          {media.attachments && media.attachments.length > 0 && (
            <div className="border-border bg-card ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-xs">
              {" "}
              <h2 className="text-foreground text-lg font-semibold">
                <I18n>Attachments</I18n>
              </h2>{" "}
              <div className="mt-4 space-y-3 text-sm">
                {" "}
                {media.attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="border-border bg-muted rounded-none sm:rounded-xl border px-4 py-3"
                  >
                    {" "}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {" "}
                      <span className="text-foreground font-medium">
                        {attachment.entityType}
                      </span>{" "}
                      <span className="text-muted-foreground text-xs tracking-[0.18em] uppercase">
                        {attachment.usageType}
                      </span>{" "}
                    </div>{" "}
                    <p className="text-muted-foreground mt-2">
                      {attachment.entityId}{" "}
                      {attachment.fieldName ? `· ${attachment.fieldName}` : ""}
                    </p>{" "}
                  </div>
                ))}{" "}
              </div>{" "}
            </div>
          )}{" "}
        </div>{" "}
        <RecordMetadataCard
          title="Record metadata"
          items={meta.map(([label, value]) => ({ label, value }))}
        />{" "}
      </div>{" "}
    </div>
  );
}
