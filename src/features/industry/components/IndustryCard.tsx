"use client";

import Image from "next/image";
import { type VariantProps } from "class-variance-authority";
import { cardVariants } from "@/shared/components/card-variants";

import { cn } from "@/lib/utils";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Industry } from "../types/industry.types";

export interface IndustryCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  industry: Industry;
  cardImageAlt?: string;
  hide?: boolean;
}

export function IndustryCard({
  industry,
  cardImageAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: IndustryCardProps) {
  if (hide) return null;

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. কার্ড ইমেজ (যদি থাকে) */}
      {industry.cardImage && (
        <div
          className={cn(
            "bg-muted/30 relative mb-2 w-full shrink-0 overflow-hidden rounded-lg",
            size === "sm" ? "h-28" : size === "lg" ? "h-44" : "h-36"
          )}
        >
          <Image
            src={industry.cardImage}
            alt={cardImageAlt || industry.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="from-background/55 absolute inset-0 bg-linear-to-t via-transparent to-transparent" />
        </div>
      )}

      {/* 🟢 ২. হেডার ও টাইটেল */}
      <div className="mb-2 flex items-start justify-between gap-3">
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
            href={`/industries/${industry.slug}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {industry.title}
          </Link>
        </h3>
        {industry.order !== undefined && (
          <span className="border-border bg-muted/50 text-muted-foreground shrink-0 rounded-md border px-2 py-0.5 text-xs font-semibold tracking-wider uppercase">
            {String(industry.order).padStart(2, "0")}
          </span>
        )}
      </div>

      {/* 🟢 ৩. ডেসক্রিপশন (flex-1 স্পেস লক) */}
      <div className="mb-3 min-h-[2.5rem] flex-1">
        {industry.shortDesc ? (
          <p
            className={cn(
              "text-muted-foreground line-clamp-3 leading-relaxed",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            {industry.shortDesc}
          </p>
        ) : (
          <p
            className={cn(
              "text-muted-foreground/60 leading-relaxed italic",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            <I18n>No short description provided.</I18n>
          </p>
        )}
      </div>

      {/* 🟢 ৪. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <div className="flex gap-1.5">
          {industry.status === "PUBLISHED" ? (
            <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-500">
              <I18n>Published</I18n>
            </span>
          ) : industry.status === "ARCHIVED" ? (
            <span className="inline-flex items-center rounded-full border border-rose-500/20 bg-rose-500/10 px-2 py-0.5 text-xs font-semibold text-rose-500">
              <I18n>Archived</I18n>
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-500">
              <I18n>Draft</I18n>
            </span>
          )}
        </div>

        {industry._count !== undefined && (
          <Link
            href={`/industries/${industry.slug}`}
            className="text-primary hover:text-foreground relative z-20 text-xs font-semibold transition-colors"
          >
            {industry._count.services} <I18n>services ·</I18n> {industry._count.projects}{" "}
            <I18n>projects</I18n>
          </Link>
        )}
      </div>
    </article>
  );
}
