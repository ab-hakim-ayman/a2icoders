"use client";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { CaseStudy } from "../types/case-study.types";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  description?: string;
  detailHref?: string;
  actionHref?: string;
  actionLabel?: string;
  cardImageAlt?: string;
}

export function CaseStudyCard({
  caseStudy,
  description,
  detailHref,
  actionHref,
  actionLabel,
  cardImageAlt,
}: CaseStudyCardProps) {
  const isAdminView = !actionHref;
  const cardDescription = description || caseStudy.shortDesc || "";

  return (
    <article className="group hover:border-border-strong border-border bg-card hover:bg-muted relative mx-auto flex min-h-[480px] w-full max-w-[310px] flex-col overflow-hidden border p-5 shadow-sm transition-all duration-300 hover:translate-y-[-2px] hover:shadow-md">
      <div className="mb-5 min-w-0">
        <h3 className="text-foreground line-clamp-2 text-lg leading-6 font-semibold">
          <Link
            href={detailHref || `/case-studies/${caseStudy.slug}`}
            className="hover:text-primary before:absolute before:inset-0 before:content-['']"
          >
            {caseStudy.title}
          </Link>
        </h3>

        <span className="bg-muted text-muted-foreground mt-2 inline-block rounded-md px-2 py-0.5 text-xs">
          {caseStudy.project?.client?.title || caseStudy.project?.industry?.title || "Case Study"}
        </span>
      </div>

      <div className="mb-5 min-h-[130px] flex-1">
        {cardDescription ? (
          <p className="text-foreground line-clamp-5 text-sm leading-6">{cardDescription}</p>
        ) : (
          <p className="text-muted-foreground text-sm leading-6 italic">
            <I18n>No description provided.</I18n>
          </p>
        )}
      </div>

      {caseStudy.cardImage ? (
        <div className="relative mb-5 h-40 overflow-hidden">
          <Image
            src={caseStudy.cardImage}
            alt={cardImageAlt || caseStudy.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105 rounded-md"
          />
        </div>
      ) : null}

      <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-2">
        {isAdminView ? (
          <>
            <div className="flex flex-wrap gap-2">
              {caseStudy.status === "PUBLISHED" ? (
                <span className="border-success/20 bg-success/10 text-success inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold">
                  <I18n>Published</I18n>
                </span>
              ) : (
                <span className="border-warning/20 bg-warning/10 text-warning inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold">
                  <I18n>Draft</I18n>
                </span>
              )}

              {caseStudy.isFeatured ? (
                <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold">
                  <I18n>Featured</I18n>
                </span>
              ) : null}
            </div>

            <Link
              href={`/admin/case-studies/${caseStudy.id}/edit`}
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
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
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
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
