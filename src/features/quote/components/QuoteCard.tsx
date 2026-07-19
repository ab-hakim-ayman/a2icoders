"use client";

import Image from "next/image";
import { ChevronRight, Quote } from "lucide-react";
import { Link } from "@/shared/i18n";
import type { QuoteRecord } from "../types/quote.types";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";

interface QuoteCardProps {
  quote: QuoteRecord;
  className?: string;
}

function getDisplayName(quote: QuoteRecord) {
  return quote.authorProfile?.fullName || quote.authorName || "Leadership";
}

function getDisplayDesignation(quote: QuoteRecord) {
  return (
    quote.authorProfile?.designation || quote.authorDesignation || quote.type || "Leadership Team"
  );
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((item) => item[0]?.toUpperCase() ?? "")
    .join("");
}

export function QuoteCard({ quote, className }: QuoteCardProps) {
  const authorName = getDisplayName(quote);
  const designation = getDisplayDesignation(quote);

  const photo =
    quote.authorProfile?.avatar || quote.authorPhoto || quote.authorProfile?.user?.avatar;

  return (
    <article
      className={cn(
        "group border-border bg-card shadow-3xs hover:border-primary/20 hover:bg-card/70 relative box-border flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-none sm:rounded-xl border p-6 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xs",
        className
      )}
    >
      {}
      <div className="w-full">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="border-border/80 bg-background/50 text-muted-foreground shadow-3xs inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase">
              <Quote className="text-primary/70 h-3 w-3" />
              <span>
                <I18n>Insight</I18n>
              </span>
            </span>

            {quote.isFeatured && (
              <span className="bg-primary/10 border-primary/10 text-primary inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase">
                <I18n>Featured</I18n>
              </span>
            )}
          </div>
        </div>

        <h3 className="text-foreground/95 mt-4 text-base leading-snug font-bold tracking-tight sm:text-lg">
          <Link
            href={`/quotes/${quote.id}`}
            className="hover:text-primary transition-colors duration-200 before:absolute before:inset-0 before:z-0"
          >
            {quote.title || `Perspective from ${authorName.split(" ")[0]}`}
          </Link>
        </h3>
      </div>

      {}
      <div className="mt-5 mb-6 flex min-h-[90px] flex-1 items-center">
        <blockquote className="text-foreground/80 group-hover:text-foreground line-clamp-4 text-sm leading-relaxed font-medium tracking-tight italic transition-colors duration-300 sm:text-[15px]">
          “{quote.quote}”
        </blockquote>
      </div>

      {}
      <div className="border-border/40 relative z-10 w-full space-y-4 border-t pt-4">
        <div className="flex items-center gap-3">
          {photo ? (
            <div className="border-border bg-surface-elevated/60 relative h-10 w-10 shrink-0 overflow-hidden rounded-full border">
              <Image
                src={photo}
                alt={authorName}
                fill
                sizes="40px"
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105 rounded-md"
              />
            </div>
          ) : (
            <div className="border-primary/20 bg-primary/10 text-primary shadow-3xs flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs font-bold">
              {getInitials(authorName)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-foreground group-hover:text-primary truncate text-xs font-bold transition-colors duration-300">
              {authorName}
            </p>
            <p className="text-muted-foreground mt-0.5 truncate text-[11px] font-medium">
              {designation}
            </p>
          </div>

          {}
          <div className="border-border/80 bg-background/40 group-hover:border-primary/30 group-hover:bg-primary/5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300">
            <ChevronRight className="text-muted-foreground group-hover:text-primary h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </article>
  );
}
