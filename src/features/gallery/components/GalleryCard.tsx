"use client";

import Image from "next/image";
import { ChevronRight, Layers3, Image as ImageIcon } from "lucide-react";
import { Link } from "@/shared/i18n";
import { type VariantProps } from "class-variance-authority";
import { cardVariants } from "@/shared/components/card-variants";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { Gallery } from "../types/gallery.types";

export interface GalleryCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  gallery: Gallery;
  isAdmin?: boolean;
  coverImageAlt?: string;
  hide?: boolean;
}

export function GalleryCard({
  gallery,
  isAdmin,
  coverImageAlt,
  variant,
  size,
  className,
  hide,
  ...props
}: GalleryCardProps) {
  if (hide) return null;
  const itemCount = gallery.items?.length || 0;
  const imageAlt = coverImageAlt || gallery.title;
  const isMinimal = variant === "minimal";

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-6 shadow-xs transition-all duration-500 hover:shadow-xl hover:border-primary/50 min-h-[340px]",
        cardVariants({ variant, size }),
        className
      )}
      {...props}
    >
      {/* 🖼️ 1. Background Image (Always Visible & Zooms on Hover) */}
      {gallery.coverImage ? (
        <Image
          src={gallery.coverImage}
          alt={imageAlt}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "absolute inset-0 z-0 object-cover transition-transform duration-700 ease-out group-hover:scale-108",
            isMinimal && "rounded-xl"
          )}
        />
      ) : (
        <div className={cn("absolute inset-0 z-0 bg-muted flex items-center justify-center", isMinimal && "rounded-xl")}>
          <ImageIcon className="h-12 w-12 text-muted-foreground/40" />
        </div>
      )}

      {/* 🌗 2. Dynamic Gradient Overlay */}
      {/* Normal: Subtle bottom gradient so text is readable */}
      {/* Hover: Rich dark overlay appears to highlight title */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-[1] transition-all duration-500 bg-gradient-to-t from-black/85 via-black/30 to-black/10 group-hover:from-black/95 group-hover:via-black/75 group-hover:to-black/50",
          isMinimal && "rounded-xl"
        )}
      />

      {/* 🏷️ 3. Top Badges Row (Always Visible) */}
      <div className="relative z-10 flex w-full items-start justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-md shadow-xs">
          <Layers3 className="text-primary h-3 w-3" />
          <span>
            {itemCount} <I18n>Assets</I18n>
          </span>
        </span>

        {isAdmin && gallery.status && (
          <span
            className={cn(
              "rounded-full border px-3 py-0.5 text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-xs",
              gallery.status === "PUBLISHED"
                ? "border-emerald-500/40 bg-emerald-950/80 text-emerald-400"
                : gallery.status === "ARCHIVED"
                  ? "border-rose-500/40 bg-rose-950/80 text-rose-400"
                  : "border-amber-500/40 bg-amber-950/80 text-amber-400"
            )}
          >
            {gallery.status.toLowerCase()}
          </span>
        )}
      </div>

      {/* 📝 4. Bottom Content Block */}
      <div className="relative z-10 mt-auto flex w-full flex-col text-left pt-8">

        {/* 🎯 TITLE: Hidden by default (opacity-0 & translated down), visible on hover (opacity-100) */}
        <div className="overflow-hidden transition-all duration-500 max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mb-2">
          <h3 className="font-sans text-lg sm:text-xl font-bold leading-tight tracking-tight text-white drop-shadow-md">
            <Link
              href={isAdmin ? `/admin/galleries/${gallery.id}` : `/galleries/${gallery.slug}`}
              className="transition-colors before:absolute before:inset-0 before:z-0 hover:text-primary"
            >
              {gallery.title}
            </Link>
          </h3>
        </div>

        {/* 📄 DESCRIPTION: Always Visible */}
        <p className="line-clamp-2 text-xs sm:text-sm font-medium leading-relaxed text-zinc-200 drop-shadow-xs">
          {gallery.shortDesc ||
            "Explore this showcase containing curated project visuals and assets."}
        </p>

        {/* 🔗 ACTION LINK: Always Visible */}
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/20 pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors duration-300 group-hover:text-primary">
            {isAdmin ? "Manage Scope" : "View Collection"}
            <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 text-primary" />
          </span>
        </div>

      </div>
    </article>
  );
}