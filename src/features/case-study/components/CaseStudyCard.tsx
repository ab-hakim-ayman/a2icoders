"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { cardVariants } from "@/shared/components/card-variants";
import { CaseStudy } from "../types/case-study.types";

export interface CaseStudyCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  caseStudy: CaseStudy;
  description?: string;
  detailHref?: string;
  actionHref?: string;
  actionLabel?: string;
  cardImageAlt?: string;
  hide?: boolean;
}

export function CaseStudyCard({
  caseStudy,
  description,
  detailHref,
  actionHref,
  actionLabel,
  cardImageAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: CaseStudyCardProps) {
  if (hide) return null;

  const isAdminView = !actionHref;
  const cardDescription = description || caseStudy.shortDesc || "";

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. হেডার ও টাইটেল */}
      <div className="mb-2 min-w-0">
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-bold">
          <Link
            href={detailHref || `/case-studies/${caseStudy.slug}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {caseStudy.title}
          </Link>
        </h3>

        <span className="bg-muted/60 text-muted-foreground border-border mt-2 inline-block rounded-md border px-2 py-0.5 text-xs font-medium">
          {caseStudy.project?.client?.title || caseStudy.project?.industry?.title || "Case Study"}
        </span>
      </div>

      {/* 🟢 ২. ডেসক্রিপশন (flex-1 স্পেস লক) */}
      <div className="mb-3 flex-1">
        {cardDescription ? (
          <p
            className={cn(
              "text-muted-foreground line-clamp-3 leading-relaxed",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            {cardDescription}
          </p>
        ) : (
          <p
            className={cn(
              "text-muted-foreground/60 leading-relaxed italic",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            <I18n>No description provided.</I18n>
          </p>
        )}
      </div>

      {/* 🟢 ৩. কার্ড ইমেজ (যদি থাকে) */}
      {caseStudy.cardImage && (
        <div
          className={cn(
            "bg-muted/30 relative mb-3 w-full overflow-hidden rounded-lg",
            size === "sm" ? "h-28" : size === "lg" ? "h-44" : "h-36"
          )}
        >
          <Image
            src={caseStudy.cardImage}
            alt={cardImageAlt || caseStudy.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* 🟢 ৪. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        {isAdminView ? (
          <>
            <div className="flex flex-wrap gap-1.5">
              {caseStudy.status === "PUBLISHED" ? (
                <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-500">
                  <I18n>Published</I18n>
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-500">
                  <I18n>Draft</I18n>
                </span>
              )}

              {caseStudy.isFeatured ? (
                <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold">
                  <I18n>Featured</I18n>
                </span>
              ) : null}
            </div>

            <Link
              href={`/admin/case-studies/${caseStudy.id}/edit`}
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
            >
              <I18n>Manage</I18n>
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </>
        ) : (
          <>
            <div />
            <Link
              href={actionHref || `/case-studies/${caseStudy.slug}`}
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
            >
              {actionLabel || "View details"}
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </>
        )}
      </div>
    </article>
  );
}
