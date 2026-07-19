"use client";
import Image from "next/image";
import { ChevronRight, Quote, Star } from "lucide-react";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Testimonial } from "../types/testimonial.types";

interface TestimonialCardProps {
  testimonial: Testimonial;
  authorImageAlt?: string;
}

export function TestimonialCard({ testimonial, authorImageAlt }: TestimonialCardProps) {
  return (
    <article className="group hover:border-border-strong border-border/80 bg-card hover:bg-muted relative flex h-full min-h-[440px] w-full flex-col overflow-hidden rounded-none sm:rounded-lg border p-5 xl:p-6 shadow-sm transition-all duration-300 hover:translate-y-[-2px] hover:shadow-md">
      <div className="mb-5 flex flex-wrap items-center gap-2.5">
        <span className="border-border/80 bg-muted text-muted-foreground inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-semibold">
          <Star className="fill-warning text-warning h-3.5 w-3.5" />
          {testimonial.rating}/5
        </span>
        {testimonial.isFeatured && (
          <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center rounded-full border px-3 py-1.5 text-[10px] font-semibold">
            <I18n>Featured</I18n>
          </span>
        )}
      </div>

      <Quote className="text-muted-foreground h-8 w-8 opacity-30" />

      <p className="text-foreground mt-3 xl:mt-4 flex-1 text-base leading-relaxed font-medium before:content-['“'] after:content-['”'] sm:text-lg">
        {testimonial.message}
      </p>

      <div className="border-border/70 mt-6 xl:mt-8 flex items-center justify-between gap-4 border-t pt-4 xl:pt-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="border-border bg-muted relative h-12 w-12 shrink-0 overflow-hidden rounded-full border">
            {testimonial.authorImage ? (
              <Image
                src={testimonial.authorImage}
                alt={authorImageAlt || testimonial.authorName}
                fill
                unoptimized
                className="object-cover rounded-sm"
              />
            ) : (
              <div className="text-muted-foreground flex h-full w-full items-center justify-center text-lg font-bold uppercase">
                {testimonial.authorName.charAt(0)}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-foreground truncate text-base leading-tight font-semibold">
              {testimonial.authorName}
            </h4>
            <p className="text-muted-foreground mt-1 truncate text-xs">
              {testimonial.authorPosition}
            </p>
          </div>
        </div>

        <Link
          href={`/testimonials/${testimonial.id}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
          aria-label={`View details for ${testimonial.authorName}'s testimonial`}
        >
          <span className="sr-only sm:not-sr-only sm:inline-block">
            <I18n>Details</I18n>
          </span>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
