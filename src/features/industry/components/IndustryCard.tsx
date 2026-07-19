import Image from "next/image";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Industry } from "../types/industry.types";

interface IndustryCardProps {
  industry: Industry;
  cardImageAlt?: string;
}

export function IndustryCard({ industry, cardImageAlt }: IndustryCardProps) {
  return (
    <article className="group border-border bg-card ui-card-hover flex flex-col overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
      {industry.cardImage && (
        <div className="relative h-44 overflow-hidden">
          <Image
            src={industry.cardImage}
            alt={cardImageAlt || industry.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-[1.03] rounded-md"
          />
          <div className="from-background/55 absolute inset-0 bg-linear-to-t via-transparent to-transparent" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-foreground text-xl font-semibold tracking-[-0.04em]">
            <Link
              href={`/industries/${industry.slug}`}
              className="hover:text-primary transition-colors"
            >
              {industry.title}
            </Link>
          </h3>
          <span className="border-border bg-muted/50 text-muted-foreground shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase">
            {String(industry.order).padStart(2, "0")}
          </span>
        </div>

        {industry.shortDesc && (
          <p className="text-muted-foreground mb-4 line-clamp-3 text-sm leading-7">
            {industry.shortDesc}
          </p>
        )}

        <div className="border-border mt-auto flex items-center justify-between border-t pt-4">
          <div className="flex gap-2">
            {industry.status === "PUBLISHED" ? (
              <span className="border-success/20 bg-success/10 text-success inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold">
                <I18n>Published</I18n>
              </span>
            ) : industry.status === "ARCHIVED" ? (
              <span className="border-destructive/20 bg-destructive/10 text-destructive inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold">
                <I18n>Archived</I18n>
              </span>
            ) : (
              <span className="border-warning/20 bg-warning/10 text-warning inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold">
                <I18n>Draft</I18n>
              </span>
            )}
          </div>

          {industry._count !== undefined && (
            <Link
              href={`/industries/${industry.slug}`}
              className="text-primary text-xs font-semibold transition hover:opacity-80"
            >
              {industry._count.services} <I18n>services ·</I18n> {industry._count.projects}{" "}
              <I18n>projects</I18n>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
