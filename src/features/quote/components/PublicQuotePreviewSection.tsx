"use client";

import { useMemo } from "react";
import { PreviewSectionHeader } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import type { QuoteRecord } from "../types/quote.types";
import { QuoteCard } from "./QuoteCard";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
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

// 🟢 কারেক্ট টাইপ নাম
export interface PublicQuotePreviewSectionProps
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
): QuoteRecord[] {
    const seenIds = new Set<string>();
    return [...featuredQuotes, ...publishedQuotes]
        .filter((quote) => {
            if (!quote || typeof quote !== "object") return false;
            const id = String(quote.id || Math.random());
            if (seenIds.has(id)) return false;
            seenIds.add(id);
            return true;
        })
        .slice(0, limit);
}

function QuoteCardSkeleton() {
    return (
        <div className="border-border bg-card flex h-[320px] w-full animate-pulse flex-col justify-between rounded-xl border p-6 shadow-xs">
            <div className="space-y-4">
                <div className="bg-muted/80 h-4 w-20 rounded-full" />
                <div className="space-y-2.5 pt-2">
                    <div className="bg-muted/80 h-4 w-full rounded-md" />
                    <div className="bg-muted/80 h-4 w-4/5 rounded-md" />
                </div>
                <div className="space-y-2 pt-2">
                    <div className="bg-muted/60 h-3 w-full rounded-md" />
                    <div className="bg-muted/60 h-3 w-3/4 rounded-md" />
                </div>
            </div>
            <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="bg-muted/80 h-8 w-8 shrink-0 rounded-full" />
                <div className="space-y-1.5 w-full">
                    <div className="bg-muted/80 h-3.5 w-24 rounded-md" />
                    <div className="bg-muted/80 h-3 w-16 rounded-md" />
                </div>
            </div>
        </div>
    );
}

// 🟢 Named Export এবং সঠিক ফাংশন নাম
export function PublicQuotePreviewSection({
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
    const safeLimit = Math.min(Math.max(limit, 1), 12);
    const initialItems = externalItems || legacyQuotes;
    const shouldFetch = !initialItems;

    const featuredQuery = useFeaturedQuotes();
    const publishedQuery = usePublishedQuotes();

    const quotes = useMemo<QuoteRecord[]>(() => {
        if (initialItems) {
            return (Array.isArray(initialItems) ? initialItems : []).slice(0, safeLimit);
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
                    <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {Array.from({ length: safeLimit }).map((_, idx) => (
                            <QuoteCardSkeleton key={idx} />
                        ))}
                    </div>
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

                {/* EQUAL FLEX/GRID CARD LAYOUT */}
                <div className="w-full">
                    <ScrollReveal className="w-full">
                        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">
                            {quotes.map((quote, index) => (
                                <QuoteCard
                                    key={quote?.id ? String(quote.id) : index}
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
                                    className="h-full w-full"
                                />
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}