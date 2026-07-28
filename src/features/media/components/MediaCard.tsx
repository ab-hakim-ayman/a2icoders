"use client";
import Image from "next/image";
import { Link } from "@/shared/i18n";
import type { MediaRecord } from "../types/media.types";
import { FileText, ImageIcon, PlayCircle, Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import { type VariantProps } from "class-variance-authority";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { useState } from "react";

function CopyUrlButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      type="button"
      className="border-border bg-card text-foreground hover:bg-muted inline-flex items-center justify-center rounded-none border px-3 py-2 text-xs font-semibold shadow-xs transition-colors sm:rounded-lg"
      title="Copy direct Cloudinary URL"
    >
      {copied ? <Check className="text-success h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

function MediaIcon({ type }: { type: string }) {
  if (type === "IMAGE") return <ImageIcon className="h-4 w-4 rounded-md" />;
  if (type === "VIDEO") return <PlayCircle className="h-4 w-4" />;
  return <FileText className="h-4 w-4" />;
}

function MediaPreview({ media }: { media: MediaRecord }) {
  if (media.resourceType === "IMAGE") {
    return (
      <Image
        src={media.url}
        alt={media.altText || media.originalFilename || "Media"}
        fill
        sizes="96px"
        unoptimized
        className="rounded-md object-cover"
      />
    );
  }
  return (
    <div className="text-muted-foreground flex h-full w-full items-center justify-center">
      <MediaIcon type={media.resourceType} />
    </div>
  );
}

interface MediaCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "media">, VariantProps<typeof cardVariants> {
  media: MediaRecord;
  hide?: boolean;
}

export function MediaCard({ media, hide, variant, size, className, ...props }: MediaCardProps) {
  if (hide) return null;
  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      <div className="bg-muted/50 relative block h-44 w-full">
        <MediaPreview media={media} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-foreground line-clamp-2 min-h-[3rem] truncate text-sm font-bold">
              {media.originalFilename || media.providerAssetId}
            </h3>
            <p className="text-muted-foreground mt-1 text-xs">
              {media.resourceType} · {media.provider}
            </p>
          </div>
          <span
            className={
              media.isArchived
                ? "bg-muted/50 text-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                : "bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
            }
          >
            {media.isArchived ? "Archived" : "Active"}
          </span>
        </div>
        <div className="text-muted-foreground mt-4 flex flex-wrap gap-2 text-xs">
          <span>{media.folder || "root"}</span> <span>•</span>
          <span>
            <FormattedDate date={media.createdAt} />
          </span>
        </div>
        <div className="border-border mt-auto flex items-center justify-between gap-3 pt-3">
          <Link
            href={"/admin/media/" + media.id}
            className="border-border bg-card text-foreground hover:bg-muted inline-flex items-center justify-center rounded-md border px-4 py-2 text-xs font-semibold shadow-xs transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            <I18n>Details</I18n>
          </Link>
          <CopyUrlButton url={media.url} />
        </div>
      </div>
    </article>
  );
}
