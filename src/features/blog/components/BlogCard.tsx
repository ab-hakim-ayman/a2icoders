"use client";

import Image from "next/image";
import { CalendarDays, ChevronRight, Clock3 } from "lucide-react";
import { Link } from "@/shared/i18n";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Blog } from "../types/blog.types";

const blogCardVariants = cva(
  "group relative flex h-full w-full transition-all duration-300 border overflow-hidden",
  {
    variants: {
      variant: {
        classic:
          "rounded-xl border-border bg-card hover:border-border-strong hover:bg-muted/30 shadow-xs hover:-translate-y-1 hover:shadow-md",
        glassmorphic:
          "rounded-xl bg-card/40 backdrop-blur-md border-border hover:bg-card/60 shadow-xs hover:-translate-y-1 hover:shadow-lg",
        brutalist:
          "bg-background border-3 border-border rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)]",
        "gradient-glow":
          "rounded-xl bg-gradient-to-b from-card/90 to-muted/40 border-border shadow-xs hover:-translate-y-1 hover:shadow-md",
        banner: "rounded-xl border-border bg-foreground text-background shadow-md",
      },
      layout: {
        vertical: "flex-col h-full p-6",
        horizontal: "flex-col md:flex-row md:items-center gap-6 min-h-[220px] p-6",
      },
      size: {
        sm: "p-4 text-xs",
        default: "p-6 text-sm",
        lg: "p-6 text-base",
      },
    },
    defaultVariants: {
      variant: "classic",
      layout: "vertical",
      size: "default",
    },
  }
);

export interface BlogCardProps
  extends React.HTMLAttributes<HTMLElement>,
  VariantProps<typeof blogCardVariants> {
  blog: Blog;
  cardImageAlt?: string;
  showViews?: boolean;
  hide?: boolean;
}

export function BlogCard({
  blog,
  cardImageAlt,
  variant,
  layout,
  size,
  showViews = false,
  hide,
  className,
  ...props
}: BlogCardProps) {
  if (hide) return null;

  const isHorizontal = layout === "horizontal";
  const isBrutalist = variant === "brutalist";
  const isBanner = variant === "banner";

  const titleSizeClass = size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg";

  return (
    <article
      className={cn(blogCardVariants({ variant, layout, size, className }))}
      {...props}
    >
      {/* 🟢 ১. ইমেজ সেকশন */}
      {blog.cardImage && (
        <div
          className={cn(
            "bg-muted/40 relative aspect-video shrink-0 overflow-hidden rounded-lg",
            isBanner ? "aspect-none absolute inset-0 z-0 h-full w-full rounded-none" : "",
            isHorizontal && !isBanner ? "mb-4 w-full md:mb-0 md:w-64 lg:w-72" : "",
            !isHorizontal && !isBanner ? "mb-4 h-40 w-full" : "",
            isBrutalist && "border-border rounded-none border-2"
          )}
        >
          <Image
            src={blog.cardImage}
            alt={cardImageAlt || blog.title}
            fill
            unoptimized
            className={cn(
              "object-cover transition duration-500 group-hover:scale-105",
              isBanner ? "brightness-[0.35] group-hover:brightness-[0.25]" : ""
            )}
          />
        </div>
      )}

      {/* 🟢 ২. কন্টেন্ট বডি (flex-col + flex-1 দিয়ে স্পেসিং ফিক্সড রাখা হয়েছে) */}
      <div
        className={cn(
          "flex h-full min-w-0 flex-1 flex-col justify-between",
          isBanner ? "relative z-10 pt-20" : ""
        )}
      >
        <div className="space-y-3">
          {/* মেটা ইনফো (ডেট ও রিড টাইম) */}
          <div
            className={cn(
              "flex flex-wrap items-center gap-2 text-xs select-none",
              isBanner ? "text-muted-foreground" : "text-muted-foreground"
            )}
          >
            {blog.publishedAt && (
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium",
                  isBanner ? "bg-black/40 backdrop-blur-xs" : "bg-muted/80"
                )}
              >
                <CalendarDays className="h-3.5 w-3.5" />
                <FormattedDate date={blog.publishedAt} />
              </span>
            )}

            {blog.readTime && (
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium",
                  isBanner ? "bg-black/40 backdrop-blur-xs" : "bg-muted/80"
                )}
              >
                <Clock3 className="h-3.5 w-3.5" />
                {blog.readTime} <I18n>min read</I18n>
              </span>
            )}
          </div>

          {/* টাইটেল (২ লাইনের মিনিমাম স্পেস ফিক্সড) */}
          <h3
            className={cn(
              "line-clamp-2 min-h-[3rem] leading-snug font-bold tracking-tight",
              titleSizeClass,
              isBrutalist ? "text-foreground font-mono uppercase" : "",
              isBanner ? "text-background drop-shadow-md" : "text-foreground"
            )}
          >
            <Link
              href={`/blogs/${blog.slug}`}
              className="hover:text-primary block transition-colors before:absolute before:inset-0 before:content-['']"
            >
              {blog.title}
            </Link>
          </h3>

          {/* শর্ট ডেসক্রিপশন (flex-1 স্পেস লক) */}
          <div className={isHorizontal && !isBanner ? "block" : "min-h-[60px] flex-1"}>
            {blog.excerpt ? (
              <p
                className={cn(
                  "line-clamp-3 text-xs leading-relaxed sm:text-sm",
                  isBanner ? "text-foreground drop-shadow-sm" : "text-muted-foreground"
                )}
              >
                {blog.excerpt}
              </p>
            ) : (
              <p className="text-muted-foreground/60 text-xs leading-relaxed italic sm:text-sm">
                <I18n>No article excerpt provided.</I18n>
              </p>
            )}
          </div>
        </div>

        {/* 🟢 ৩. ফুটার (mt-auto দিয়ে নিচে লক করা) */}
        <div
          className={cn(
            "relative z-10 mt-5 flex items-center justify-between gap-4 border-t pt-3",
            isBanner ? "border-white/10" : "border-border"
          )}
        >
          <div className="flex max-w-[70%] flex-wrap gap-1.5">
            {blog.categories?.slice(0, 2).map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className={cn(
                  "border px-3 py-0.5 text-xs font-bold transition-all",
                  isBrutalist && "border-border bg-muted text-foreground rounded-none",
                  isBanner &&
                  "text-muted-foreground hover:text-background border-white/10 bg-black/40",
                  !isBrutalist &&
                  !isBanner &&
                  "border-border bg-muted/60 text-muted-foreground hover:border-primary/30 hover:text-primary rounded-full"
                )}
              >
                #{category.title}
              </Link>
            ))}
          </div>

          <span
            className={cn(
              "pointer-events-none inline-flex shrink-0 items-center gap-1 text-xs font-bold transition-colors",
              isBrutalist ? "text-foreground font-mono uppercase" : "",
              isBanner
                ? "group-hover:text-primary text-foreground"
                : "text-primary group-hover:text-foreground"
            )}
          >
            <span>
              <I18n>Read article</I18n>
            </span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}