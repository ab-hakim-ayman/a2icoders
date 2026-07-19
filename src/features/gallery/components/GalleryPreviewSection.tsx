"use client";

import { useMemo } from "react";
import { PreviewSectionHeader } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { GalleryCard } from "./GalleryCard";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { usePublishedGalleries } from "../hooks/useGallery";

const sectionVariants = cva(
  "relative w-full transition-all duration-500 overflow-hidden flex justify-center items-center mx-auto",
  {
    variants: {
      variant: {
        classic: "bg-transparent border-0 shadow-none",
        glassmorphic: "bg-transparent border-0 shadow-none",
        brutalist: "bg-transparent border-0 shadow-none",
        "gradient-glow": "bg-transparent border-0 shadow-none",
        minimal: "bg-transparent border-0 shadow-none",
      },
      size: {
        sm: "py-2",
        default: "py-4",
        lg: "py-6",
      },
    },
    defaultVariants: {
      variant: "classic",
      size: "default",
    },
  }
);

const containerVariants = cva(
  "container-custom flex flex-col items-center justify-center text-center",
  {
    variants: {
      size: {
        sm: "py-6",
        default: "py-12",
        lg: "py-16",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

interface GalleryPreviewSectionProps
  extends VariantProps<typeof sectionVariants>, VariantProps<typeof containerVariants> {
  limit?: number;
  hideHeader?: boolean;
  cardVariant?: "classic" | "glassmorphic" | "brutalist" | "gradient-glow" | "minimal";
}

export function GalleryPreviewSection({
  limit = 4,
  variant = "classic",
  size,
  hideHeader = false,
  cardVariant = "classic",
}: GalleryPreviewSectionProps) {
  const { data, isLoading, error } = usePublishedGalleries({ limit });

  const galleries = useMemo(
    () => [...(data?.data || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).slice(0, limit),
    [data?.data, limit]
  );

  if (isLoading) {
    return (
      <section className={cn("relative w-full px-4 sm:px-6", sectionVariants({ variant, size }))}>
        <div className={containerVariants({ size })}>
          {!hideHeader && (
            <div className="mb-10 flex w-full flex-col items-center justify-center space-y-3 text-center">
              <Skeleton className="h-4 w-24 rounded-full" />
              <Skeleton className="h-9 w-64 rounded-lg" />
            </div>
          )}
          {}
          <div className="grid w-full justify-center gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-[320px] w-full shrink-0 rounded-none sm:rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !galleries.length) return null;

  return (
    <section
      className={cn(
        "bg-background text-foreground relative w-full overflow-hidden px-4 transition-all duration-300 sm:px-6",
        sectionVariants({ variant, size })
      )}
    >
      <div className={containerVariants({ size })}>
        {}
        {variant !== "minimal" && variant !== "brutalist" && (
          <div
            aria-hidden="true"
            className="bg-primary/5 pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          />
        )}

        {}
        {!hideHeader && (
          <div className="mb-6 flex w-full flex-col items-center justify-center text-center">
            <ScrollReveal className="w-full">
              <PreviewSectionHeader
                variant="center"
                eyebrow="Gallery"
                title="Visual Highlights"
                description="Explore snapshots of our latest innovations and events."
                href="/galleries"
                ctaLabel="All galleries"
              />
            </ScrollReveal>
          </div>
        )}

        {}
          <div className="mt-6 w-full">
            <ScrollReveal>
              <div className="mx-auto box-border grid w-full grid-cols-1 items-stretch justify-center gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 3xl:gap-7 5xl:gap-8">
              {galleries.map((gallery) => (
                <GalleryCard
                  key={gallery.id}
                  gallery={gallery}

                  cardVariant={
                    cardVariant === "classic" && variant !== "classic"
                      ? (variant as any)
                      : cardVariant
                  }
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
