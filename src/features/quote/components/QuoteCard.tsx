"use client";

import Image from "next/image";
import { Quote, ChevronRight } from "lucide-react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { cardVariants } from "@/shared/components/card-variants";
import type { QuoteRecord } from "../types/quote.types";
import { enumLabel } from "@/shared/utils/enum-label";

export interface QuoteCardProps
  extends React.HTMLAttributes<HTMLElement>,
  VariantProps<typeof cardVariants> {
  quote: QuoteRecord;
  hide?: boolean;
}

function getDisplayName(quote: QuoteRecord): string {
  if (!quote) return "Leadership";
  return (
    quote.authorProfile?.fullName ||
    quote.authorName ||
    "Leadership"
  );
}

function getDisplayDesignation(quote: QuoteRecord): string {
  if (!quote) return "Leadership Team";
  return (
    quote.authorProfile?.designation ||
    quote.authorDesignation ||
    (quote.type ? enumLabel(quote.type) : "") ||
    "Leadership Team"
  );
}

// 🟢 SAFE: String নিশ্চিত করে split করা
function getInitials(name: any) {
  const safeName = typeof name === "string" ? name : "Leadership";
  return safeName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((item) => item[0]?.toUpperCase() ?? "")
    .join("");
}

export function QuoteCard({
  quote,
  hide,
  variant,
  size,
  className,
  ...props
}: QuoteCardProps) {
  if (hide || !quote) return null;

  const authorName = getDisplayName(quote);
  const designation = getDisplayDesignation(quote);
  const photo =
    quote.authorProfile?.avatar || quote.authorPhoto || quote.authorProfile?.user?.avatar;

  // 🟢 SAFE: FirstName এর জন্য সেফ স্প্লিট
  const firstName = typeof authorName === "string" ? authorName.split(" ")[0] : "Leadership";

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. হেডার ব্যাজ ও স্ট্যাটাস */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="border-border bg-muted/60 text-muted-foreground inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-bold tracking-wider uppercase">
            <Quote className="text-primary h-3 w-3" />
            <span>
              <I18n>Insight</I18n>
            </span>
          </span>

          {quote.isFeatured && (
            <span className="bg-primary/10 border-primary/20 text-primary inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold tracking-wider uppercase">
              <I18n>Featured</I18n>
            </span>
          )}
        </div>

        {quote.type && (
          <span className="border-border bg-muted/50 text-muted-foreground shrink-0 rounded-md border px-2 py-0.5 text-xs font-semibold tracking-wider uppercase">
            <I18n>{enumLabel(quote.type)}</I18n>
          </span>
        )}
      </div>

      {/* 🟢 ২. টাইটেল */}
      <div className="mb-2">
        <h3
          className={cn(
            "text-foreground line-clamp-2 min-h-[3rem] leading-6 font-bold",
            size === "sm"
              ? "min-h-[2.5rem] text-sm"
              : size === "lg"
                ? "min-h-[3.5rem] text-lg"
                : "text-base"
          )}
        >
          <Link
            href={`/quotes/${quote.id}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {quote.title || `Perspective from ${firstName}`}
          </Link>
        </h3>
      </div>

      {/* 🟢 ৩. কোট বডি */}
      <div className="mb-3 min-h-[4rem] flex-1">
        <blockquote
          className={cn(
            "text-muted-foreground line-clamp-4 leading-relaxed italic",
            size === "sm" ? "text-xs" : "text-sm"
          )}
        >
          “{quote.quote || ""}”
        </blockquote>
      </div>

      {/* 🟢 ৪. ফুটার: অথার প্রোফাইল */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {photo ? (
            <div className="border-border bg-muted/50 relative h-8 w-8 shrink-0 overflow-hidden rounded-full border shadow-2xs">
              <Image
                src={photo}
                alt={authorName}
                fill
                sizes="32px"
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="border-primary/20 bg-primary/10 text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold">
              {getInitials(authorName)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-foreground group-hover:text-primary truncate text-xs font-bold transition-colors">
              {authorName}
            </p>
            <p className="text-muted-foreground/80 truncate text-xs font-medium">
              {designation}
            </p>
          </div>
        </div>

        <Link
          href={`/quotes/${quote.id}`}
          className="border-border bg-muted/30 hover:border-primary/30 hover:bg-primary/10 relative z-20 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
        >
          <ChevronRight className="text-muted-foreground hover:text-primary h-3.5 w-3.5 transition-transform duration-300 hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}