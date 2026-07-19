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
import I18n from "@/shared/components/I18n";
import { useFeaturedQuotes, usePublishedQuotes } from "../hooks/useQuote";

const sectionVariants = cva(
  "relative w-full transition-all duration-300 overflow-hidden flex justify-center items-center mx-auto bg-background/50 border-y border-border/40",
  {
    variants: {
      variant: {
        classic: "bg-background border-border shadow-2xs",
        glassmorphic: "bg-card/20 backdrop-blur-xl border-border/40 shadow-xs",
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
        sm: "py-12",
        default: "py-20",
        lg: "py-24",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

interface QuotePreviewSectionProps
  extends VariantProps<typeof sectionVariants>, VariantProps<typeof containerVariants> {
  limit?: number;
  hideHeader?: boolean;
}

// 🔧 BENTO LAYOUT ARCHITECTURE: প্রথম কার্ডের উচ্চতা কমিয়ে হরাইজন্টাল স্প্যান বাড়ানো হয়েছে
const BENTO_LAYOUTS = [
  "md:col-span-2 xl:col-span-2 min-h-[220px] md:min-h-[240px] xl:min-h-[260px]", // 💡 Slim & Wide Feature Card
  "min-h-[220px] md:col-span-2 xl:col-span-2",
  "min-h-[220px] md:col-span-1 xl:col-span-1",
  "min-h-[220px] md:col-span-1 xl:col-span-1",
] as const;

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
        "border-border/60 bg-surface-elevated/30 flex h-full w-full animate-pulse flex-col justify-between rounded-xl border p-6",
        className
      )}
    >
      <div className="space-y-4">
        <div className="bg-surface-elevated/60 h-4 w-16 rounded-full" />
        <div className="space-y-2 pt-2">
          <div className="bg-surface-elevated/60 h-4 w-full rounded" />
          <div className="bg-surface-elevated/60 h-4 w-11/12 rounded" />
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <div className="bg-surface-elevated/60 h-10 w-10 shrink-0 rounded-full" />
      </div>
    </div>
  );
}

export function QuotePreviewSection({
  limit = 4,
  variant,
  size,
  hideHeader = false,
}: QuotePreviewSectionProps) {
  const featuredQuery = useFeaturedQuotes();
  const publishedQuery = usePublishedQuotes();

  const safeLimit = Math.min(Math.max(limit, 1), 4);

  const quotes = useMemo(() => {
    const featuredQuotes = extractQuotes(featuredQuery.data?.data);
    const publishedQuotes = extractQuotes(publishedQuery.data?.data);
    return getUniqueQuotes(featuredQuotes, publishedQuotes, safeLimit);
  }, [featuredQuery.data, publishedQuery.data, safeLimit]);

  const isLoading = featuredQuery.isLoading && publishedQuery.isLoading;

  if (isLoading) {
    return (
      <section className={sectionVariants({ variant })}>
        <div className={containerVariants({ size })}>
          {!hideHeader && (
            <div className="mb-12 flex w-full flex-col items-center justify-center space-y-3 text-center">
              <div className="bg-surface-elevated/50 h-4 w-24 animate-pulse rounded-full" />
              <div className="bg-surface-elevated/50 h-8 w-64 animate-pulse rounded-md" />
            </div>
          )}
          <BentoGrid className="grid w-full items-stretch justify-center gap-4 md:grid-cols-2 xl:grid-cols-4 w-full max-w-none">
            {BENTO_LAYOUTS.map((layout, index) => (
              <BentoSkeletonCard key={index} className={layout} />
            ))}
          </BentoGrid>
        </div>
      </section>
    );
  }

  if (!quotes.length) {
    return (
      <section className={cn("relative isolate mx-auto w-full justify-center overflow-hidden", sectionVariants({ variant }))}>
        <div className={containerVariants({ size })}>
          {!hideHeader && (
            <div className="flex w-full flex-col items-center justify-center text-center">
              <PreviewSectionHeader
                variant="center"
                eyebrow="Leadership"
                title="Words that shape the company"
                description="Featured leadership quotes explain direction, culture, and delivery standards."
                href="/quotes"
                ctaLabel="All quotes"
              />
            </div>
          )}
          <div className="border-border bg-card/40 shadow-3xs mx-auto mt-12 flex w-full max-w-xl flex-col items-center justify-center rounded-none sm:rounded-lg border border-dashed px-6 py-16 text-center backdrop-blur-md">
            <p className="text-muted-foreground text-xs font-semibold tracking-wide sm:text-sm">
              <I18n>No leadership insights or quotes compiled yet.</I18n>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={cn("relative isolate mx-auto w-full justify-center overflow-hidden", sectionVariants({ variant }))}>
      <div className={containerVariants({ size })}>

        <div
          aria-hidden="true"
          className="bg-primary/5 pointer-events-none absolute top-16 -left-36 h-80 w-80 rounded-full blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="bg-primary/5 pointer-events-none absolute -right-36 bottom-8 h-96 w-96 rounded-full blur-[155px]"
        />

        {!hideHeader && (
          <div className="mb-4 flex w-full flex-col items-center justify-center text-center">
            <ScrollReveal className="w-full">
              <PreviewSectionHeader
                variant="center"
                eyebrow="Leadership"
                title="Words that shape the company"
                description="Featured leadership quotes explain direction, culture, and delivery standards."
                href="/quotes"
                ctaLabel="All quotes"
              />
            </ScrollReveal>
          </div>
        )}

        {/* GRID STRUCTURE RE-BALANCED FOR MONITOR EDGE ACCURACY */}
        <div className="mt-10 w-full overflow-hidden">
          <ScrollReveal className="w-full">
            <BentoGrid className="mx-auto box-border grid w-full items-stretch justify-center gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-4 w-full max-w-none">
              {quotes.map((quote, index) => (
                <QuoteCard
                  key={quote.id}
                  quote={quote}
                  className={cn(
                    BENTO_LAYOUTS[index] || "min-h-[220px]",
                    "border-border/50 from-card/80 to-card/40 shadow-3xs rounded-xl border bg-gradient-to-b backdrop-blur-md transition-all duration-300 w-full"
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