"use client";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "@/shared/i18n";
import { Select } from "@/shared/components";
import type { QuoteRecord } from "../types/quote.types";
import { QuoteCard } from "./QuoteCard";
import I18n from "@/shared/components/I18n";
import { useFeaturedQuotes, usePublishedQuotes } from "../hooks/useQuote";

interface PublicQuoteShowcaseProps {
  limit?: number;
  title?: string;
  subtitle?: string;
  description?: string;
  showCta?: boolean;
  previewMode?: boolean;
  showHeader?: boolean;
}
function extractQuotes(source: unknown): QuoteRecord[] {
  if (Array.isArray(source)) {
    return source as QuoteRecord[];
  }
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
export function PublicQuoteShowcase({
  limit = 3,
  title = "Words that shape the company",
  subtitle = "Leadership",
  description = "Featured leadership quotes help explain direction, culture, and the standard behind delivery.",
  showCta = true,
  previewMode = false,
  showHeader = true,
}: PublicQuoteShowcaseProps) {
  const featuredQuery = useFeaturedQuotes();
  const publishedQuery = usePublishedQuotes();
  const featuredQuotes = extractQuotes(featuredQuery.data?.data);
  const publishedQuotes = extractQuotes(publishedQuery.data?.data);
  const [search, setSearch] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState("");
  const quotes = useMemo(() => {
    const source = (featuredQuotes.length ? featuredQuotes : publishedQuotes).slice(0, limit);
    const query = search.trim().toLowerCase();
    return source.filter((quote) => {
      const matchesFeatured = !featuredOnly || String(Boolean(quote.isFeatured)) === featuredOnly;
      const haystack = [
        quote.title,
        quote.quote,
        quote.authorName,
        quote.authorDesignation,
        quote.type,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesSearch = !query || haystack.includes(query);
      return matchesFeatured && matchesSearch;
    });
  }, [featuredOnly, featuredQuotes, limit, publishedQuotes, search]);
  const isLoading = featuredQuery.isLoading || publishedQuery.isLoading;
  if (isLoading) {
    return (
      <section className="container-custom py-8 sm:py-10">
        {" "}
        <div className="border-border/50 bg-muted/30 text-foreground/90 rounded-none sm:rounded-xl border p-8 text-sm shadow-md">
          <I18n>Loading leadership perspective...</I18n>
        </div>{" "}
      </section>
    );
  }
  if (!quotes.length) return null;
  return (
    <section className="bg-background w-full py-10 sm:py-12 3xl:py-16 3xl:py-24 3xl:py-32 5xl:py-40 5xl:py-32 5xl:py-20 3xl:py-28 5xl:py-36">
      {" "}
      <div className="container-custom">
        {" "}
        {showHeader ? (
          <div className="mb-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end 3xl:grid-cols-5 5xl:grid-cols-8">
            {" "}
            <div className="max-w-3xl">
              {" "}
              <p className="text-primary text-[11px] font-semibold tracking-[0.28em] uppercase">
                {subtitle}
              </p>{" "}
              <div className="mt-3 flex items-end justify-between gap-6">
                {" "}
                <h2 className="text-foreground text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
                  {title}
                </h2>{" "}
                {previewMode ? (
                  <Link
                    href="/quotes"
                    className="text-primary hidden items-center gap-2 text-sm font-semibold lg:inline-flex"
                  >
                    {" "}
                    <I18n>All quotes</I18n> <ArrowRight className="h-4 w-4" />{" "}
                  </Link>
                ) : null}{" "}
              </div>{" "}
              <p className="text-foreground/90 mt-4 text-sm leading-8">{description}</p>{" "}
            </div>{" "}
            {!previewMode ? (
              <div className="bg-muted/30 /60 p-6">
                {" "}
                <p className="text-muted-foreground text-xs font-semibold tracking-[0.22em] uppercase">
                  <I18n>Selection</I18n>
                </p>{" "}
                <p className="text-foreground/90 mt-3 text-sm leading-7">
                  {quotes.length}{" "}
                  <I18n>leadership perspectives highlighted from published records.</I18n>
                </p>{" "}
              </div>
            ) : null}{" "}
          </div>
        ) : null}{" "}
        {!previewMode ? (
          <div
            className={`flex flex-col gap-4 ${showHeader ? "mb-8 sm:flex-row sm:justify-end" : "mb-12 lg:flex-row lg:items-end lg:justify-between"}`}
          >
            {" "}
            {!showHeader ? (
              <div>
                {" "}
                <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.28em] uppercase">
                  <I18n>Library</I18n>
                </p>{" "}
                <p className="text-foreground/90 mt-3 text-sm leading-7">
                  {quotes.length} <I18n>published leadership notes filtered by focus.</I18n>
                </p>{" "}
              </div>
            ) : null}{" "}
            <div
              className={`flex flex-col gap-4 ${showHeader ? "sm:flex-row" : "sm:flex-row lg:justify-end"}`}
            >
              {" "}
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search quotes"
                 className="border-border/50 bg-background text-foreground placeholder:text-muted-foreground hover:border-border focus:border-ring focus:ring-ring/10 block w-full max-w-sm rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              />{" "}
              <Select
                value={featuredOnly}
                onValueChange={(val) => setFeaturedOnly(val || "")}
                options={[
                  { label: "All quotes", value: "" },
                  { label: "Featured", value: "true" },
                  { label: "Regular", value: "false" },
                ]}
              />{" "}
            </div>{" "}
          </div>
        ) : null}{" "}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8">
          {" "}
          {quotes.map((quote) => (
            <QuoteCard key={quote.id} quote={quote} />
          ))}{" "}
        </div>{" "}
        {showCta ? (
          <div className="mt-8 flex justify-start">
            {" "}
            <Link
              href="/quotes"
              className="border-border/50 bg-muted/30 text-foreground hover:bg-muted/50 inline-flex items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
            >
              {" "}
              <I18n>View all quotes</I18n>{" "}
            </Link>{" "}
          </div>
        ) : null}{" "}
        {previewMode ? (
          <div className="mt-8 lg:hidden">
            {" "}
            <Link
              href="/quotes"
              className="text-primary inline-flex items-center gap-2 text-sm font-semibold"
            >
              {" "}
              <I18n>All quotes</I18n> <ArrowRight className="h-4 w-4" />{" "}
            </Link>{" "}
          </div>
        ) : null}{" "}
      </div>{" "}
    </section>
  );
}
