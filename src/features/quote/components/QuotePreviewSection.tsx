"use client";

import { useMemo } from "react";
import { PreviewSectionHeader } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import type { QuoteRecord } from "../types/quote.types";
import { QuoteCard } from "./QuoteCard";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

import { BentoGrid } from "@/components/ui/bento-grid";
import { useFeaturedQuotes, usePublishedQuotes } from "../hooks/useQuote";

const sectionVariants = cva(
  "relative w-full transition-all duration-300 overflow-hidden flex justify-center items-center mx-auto border-y border-border",
  {
    variants: {
      variant: {
        classic: "bg-background border-border shadow-2xs",
        glassmorphic: "bg-card/20 backdrop-blur-xl border-border shadow-xs",
        brutalist: "bg-card border-b-4 border-border-strong font-mono",
        "gradient-glow": "bg-background border-border shadow-brand",
        minimal: "bg-transparent border-0 shadow-none py-0",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

const containerVariants = cva(
  "container-custom flex flex-col items-center justify-center text-center mx-auto w-full",
  {
    variants: {
      size: {
        sm: "py-12 sm:py-16",
        default: "py-16 sm:py-24",
        lg: "py-20 sm:py-28",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const BENTO_LAYOUTS = [
  "md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[360px]",
  "md:col-span-1 md:row-span-1 min-h-[180px]",
  "md:col-span-1 md:row-span-1 min-h-[180px]",
  "md:col-span-2 md:row-span-1 min-h-[180px]",
] as const;

interface PublicQuotePreviewSectionProps
  extends VariantProps<typeof sectionVariants>,
  VariantProps<typeof containerVariants> {
  limit?: number;

  items?: QuoteRecord[];
  quotes?: QuoteRecord[];

  eyebrow?: string;
  title?: string;
  description?: string;
  href?: string;
  ctaLabel?: string;
  hideHeader?: boolean;
}

function extractQuotes(source: unknown): QuoteRecord[] {
  if (Array.isArray(source)) return source as QuoteRecord[];
  if (
    source &&
    typeof source === "object" &&
    "data" in source &&
    Array.isArray((source as { data?: unknown }).data)
  ) {
    return (source as { data: QuoteRecord[] }).data;
  }
  return [];
}

function getUniqueQuotes(
  featuredQuotes: QuoteRecord[],
  publishedQuotes: QuoteRecord[],
  limit: number
) {
  const seenIds = new Set<string>();
  return [...featuredQuotes, ...publishedQuotes]
    .filter((quote) => {
      const id = String(quote.id);
      if (seenIds.has(id)) return false;
      seenIds.add(id);
      return true;
    })
    .slice(0, limit);
}

function BentoSkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "border-border bg-muted/40 flex h-full w-full animate-pulse flex-col justify-between rounded-2xl border p-6 sm:p-8",
        className
      )}
    >
      <div className="space-y-4">
        <div className="bg-muted/80 h-4 w-20 rounded-full" />
        <div className="space-y-2.5 pt-3">
          <div className="bg-muted/80 h-4 w-full rounded-md" />
          <div className="bg-muted/80 h-4 w-11/12 rounded-md" />
          <div className="bg-muted/80 h-4 w-3/4 rounded-md" />
        </div>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <div className="bg-muted/80 h-10 w-10 shrink-0 rounded-full" />
        <div className="space-y-1.5 w-full">
          <div className="bg-muted/80 h-3.5 w-28 rounded-md" />
          <div className="bg-muted/80 h-3 w-20 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export function QuotePreviewSection({
  limit = 4,
  items: externalItems,
  quotes: legacyQuotes,
  eyebrow = "Leadership",
  title = "Words that shape our company",
  description = "Featured leadership quotes explain our direction, engineering culture, and delivery standards.",
  href = "/quotes",
  ctaLabel = "Explore All Quotes",
  hideHeader = false,
  variant = "classic",
  size,
}: PublicQuotePreviewSectionProps) {
  const safeLimit = Math.min(Math.max(limit, 1), 4);
  const initialItems = externalItems || legacyQuotes;

  const shouldFetch = !initialItems;

  const featuredQuery = useFeaturedQuotes();
  const publishedQuery = usePublishedQuotes();

  const quotes = useMemo<QuoteRecord[]>(() => {
    if (initialItems) {
      return [...initialItems].slice(0, safeLimit);
    }

    const featuredQuotes = extractQuotes(featuredQuery.data?.data);
    const publishedQuotes = extractQuotes(publishedQuery.data?.data);
    return getUniqueQuotes(featuredQuotes, publishedQuotes, safeLimit);
  }, [initialItems, featuredQuery.data, publishedQuery.data, safeLimit]);

  const isLoading = shouldFetch && (featuredQuery.isLoading && publishedQuery.isLoading);

  if (isLoading) {
    return (
      <section className={sectionVariants({ variant })}>
        <div className={containerVariants({ size })}>
          {!hideHeader && (
            <div className="mb-12 flex w-full flex-col items-center justify-center space-y-3 text-center">
              <Skeleton className="h-4 w-28 rounded-full" />
              <Skeleton className="h-9 w-72 rounded-lg" />
            </div>
          )}
          <BentoGrid className="grid w-full items-stretch justify-center gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-none">
            {BENTO_LAYOUTS.map((layout, index) => (
              <BentoSkeletonCard key={index} className={layout} />
            ))}
          </BentoGrid>
        </div>
      </section>
    );
  }

  if (!quotes.length) return null;

  return (
    <section className={cn("relative isolate mx-auto w-full justify-center overflow-hidden", sectionVariants({ variant }))}>
      <div className={containerVariants({ size })}>

        {/* GLOW DECORATIONS */}
        {variant !== "minimal" && variant !== "brutalist" && (
          <>
            <div
              aria-hidden="true"
              className="bg-primary/5 pointer-events-none absolute top-16 -left-36 h-80 w-80 rounded-full blur-[130px]"
            />
            <div
              aria-hidden="true"
              className="bg-primary/5 pointer-events-none absolute -right-36 bottom-8 h-96 w-96 rounded-full blur-[155px]"
            />
          </>
        )}

        {/* HEADER */}
        {!hideHeader && (
          <div className="mb-8 sm:mb-12 flex w-full flex-col items-center justify-center text-center">
            <ScrollReveal className="w-full">
              <PreviewSectionHeader
                variant="center"
                eyebrow={eyebrow}
                title={title}
                description={description}
                href={href}
                ctaLabel={ctaLabel}
              />
            </ScrollReveal>
          </div>
        )}

        {/* BENTO GRID */}
        <div className="w-full">
          <ScrollReveal className="w-full">
            <BentoGrid className="mx-auto box-border grid w-full items-stretch justify-center gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-none">
              {quotes.map((quote, index) => (
                <QuoteCard
                  key={quote.id ? String(quote.id) : index}
                  quote={quote}
                  variant={
                    variant === "glassmorphic"
                      ? "glass"
                      : variant === "gradient-glow"
                        ? "gradient"
                        : variant === "minimal"
                          ? "minimal"
                          : "default"
                  }
                  size={size === "lg" ? "lg" : size === "sm" ? "sm" : "md"}
                  className={cn(
                    BENTO_LAYOUTS[index] || "md:col-span-1 min-h-[180px]",
                    "w-full"
                  )}
                />
              ))}
            </BentoGrid>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}