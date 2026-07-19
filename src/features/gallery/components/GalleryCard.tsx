"use client";

import Image from "next/image";
import { ChevronRight, Layers3 } from "lucide-react";
import { Link } from "@/shared/i18n";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { Gallery } from "../types/gallery.types";

const cardVariants = cva(
  "group cursor-pointer relative z-0 isolate flex h-[380px] w-full flex-col overflow-hidden rounded-xl p-5 shadow-3xs transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1 hover:shadow-2xs box-border",
  {
    variants: {
      cardVariant: {
        classic: "border border-border/40 bg-card/40 backdrop-blur-md hover:border-primary/30",
        glassmorphic: "border border-white/10 bg-black/20 backdrop-blur-xl hover:border-white/30",
        minimal: "border-0 bg-transparent p-0 shadow-none rounded-none hover:translate-y-0",
        "neon-glow": "border border-border bg-card/30 hover:border-primary/50 hover:shadow-brand",
      },
    },
    defaultVariants: {
      cardVariant: "classic",
    },
  }
);

interface GalleryCardProps extends VariantProps<typeof cardVariants> {
  gallery: Gallery;
  isAdmin?: boolean;
  coverImageAlt?: string;
  className?: string;
}

export function GalleryCard({
  gallery,
  isAdmin,
  coverImageAlt,
  cardVariant,
  className,
}: GalleryCardProps) {
  const itemCount = gallery.items?.length || 0;
  const imageAlt = coverImageAlt || gallery.title;
  const isMinimal = cardVariant === "minimal";

  return (
    <article className={cn(cardVariants({ cardVariant }), className)}>
      {}
      {gallery.coverImage ? (
        <Image
          src={gallery.coverImage}
          alt={imageAlt}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "absolute inset-0 z-[var(--z-hide)] object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105",
            isMinimal && "rounded-xl"
          )}
        />
      ) : (
        <div
          className={cn(
            "bg-surface-elevated/60 absolute inset-0 z-[var(--z-hide)]",
            isMinimal && "rounded-xl"
          )}
        />
      )}

      {}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-[var(--z-hide)] bg-gradient-to-b from-black/40 via-black/10 to-black/80 transition-opacity duration-500 group-hover:from-black/50 group-hover:to-black/85",
          isMinimal && "rounded-xl"
        )}
      />

      {}
      <div className={cn("flex w-full items-start justify-between", isMinimal && "px-2 pt-4")}>
        <span className="shadow-3xs inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/25 px-2.5 py-1 text-[9px] font-bold tracking-wider text-white/90 uppercase backdrop-blur-xs">
          <Layers3 className="text-primary-foreground/70 h-3 w-3" />
          <span>
            {itemCount} <I18n>Assets</I18n>
          </span>
        </span>

        {isAdmin && gallery.status && (
          <span
            className={cn(
              "rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase backdrop-blur-xs",
              gallery.status === "PUBLISHED"
                ? "border-success/20 bg-success/10 text-success"
                : gallery.status === "ARCHIVED"
                  ? "border-destructive/20 bg-destructive/10 text-destructive"
                  : "border-warning/20 bg-warning/10 text-warning"
            )}
          >
            {gallery.status.toLowerCase()}
          </span>
        )}
      </div>

      {}
      <div className={cn("mt-auto flex w-full flex-col text-left", isMinimal && "px-2 pb-2")}>
        <h3 className="line-clamp-2 font-sans text-lg leading-tight font-bold tracking-tight text-white sm:text-xl">
          <Link
            href={isAdmin ? `/admin/galleries/${gallery.id}` : `/galleries/${gallery.slug}`}
            className="transition-colors before:absolute before:inset-0 before:z-0 hover:text-white/90"
          >
            {gallery.title}
          </Link>
        </h3>

        {}
        <div className="transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:mt-2 group-hover:h-auto group-hover:opacity-100 lg:h-0 lg:overflow-hidden lg:opacity-0">
          <p className="line-clamp-2 text-xs leading-relaxed font-medium text-white/80 sm:text-sm">
            {gallery.shortDesc ||
              "Explore this showcase containing curated project visuals and assets."}
          </p>
        </div>

        {}
        <div className="relative z-10 mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
          <span className="group-hover:text-primary inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-white uppercase transition-colors duration-300">
            {isAdmin ? "Manage Scope" : "View Collection"}
            <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
