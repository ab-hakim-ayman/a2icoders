"use client";

import Image from "next/image";
import { ChevronRight, Quote, Star } from "lucide-react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { cardVariants } from "@/shared/components/card-variants";
import { Testimonial } from "../types/testimonial.types";

export interface TestimonialCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  testimonial: Testimonial;
  authorImageAlt?: string;
  hide?: boolean;
}

export function TestimonialCard({
  testimonial,
  authorImageAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: TestimonialCardProps) {
  if (hide) return null;

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. টপ ব্যাজ (রেটিং এবং ফিচারড) */}
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="border-border bg-muted/60 text-muted-foreground inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-semibold">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {testimonial.rating}/5
        </span>
        {testimonial.isFeatured && (
          <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold">
            <I18n>Featured</I18n>
          </span>
        )}
      </div>

      <Quote className="text-muted-foreground/30 h-7 w-7 shrink-0" />

      {/* 🟢 ২. মেসেজ বডি (flex-1 দিয়ে সমান হাইট বজায় রাখবে) */}
      <div className="my-2 min-h-[5rem] flex-1">
        <p
          className={cn(
            "text-foreground line-clamp-4 leading-relaxed font-medium before:content-['“'] after:content-['”']",
            size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm sm:text-base"
          )}
        >
          {testimonial.message}
        </p>
      </div>

      {/* 🟢 ৩. ফুটার ও অথার ইনফো (mt-auto দিয়ে নিচে লকিং) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="border-border bg-muted relative h-10 w-10 shrink-0 overflow-hidden rounded-full border">
            {testimonial.authorImage ? (
              <Image
                src={testimonial.authorImage}
                alt={authorImageAlt || testimonial.authorName}
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <div className="text-muted-foreground flex h-full w-full items-center justify-center text-sm font-bold uppercase">
                {testimonial.authorName?.charAt(0) || "U"}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-foreground truncate text-xs font-bold sm:text-sm">
              {testimonial.authorName}
            </h4>
            <p className="text-muted-foreground mt-0.5 truncate text-xs">
              {testimonial.authorPosition}
            </p>
          </div>
        </div>

        <Link
          href={`/testimonials/${testimonial.id}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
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
