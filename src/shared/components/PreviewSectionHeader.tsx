"use client";

import { ArrowRight } from "lucide-react";
import { Link } from "@/shared/i18n";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// 🎛️ CVA Layout Variants optimized for better responsive flow
const headerVariants = cva("mb-12 flex flex-col gap-5 w-full box-border", {
  variants: {
    variant: {
      split: "md:flex-row md:items-end md:justify-between items-start justify-start text-left",
      center: "items-center justify-center text-center",
      stacked: "items-start justify-start text-left",
      minimal: "items-start justify-start text-left mb-6 gap-3",
    },
    theme: {
      light: "text-foreground",
      dark: "text-foreground",
    },
  },
  defaultVariants: {
    variant: "split",
    theme: "light",
  },
});

interface PreviewSectionHeaderProps extends VariantProps<typeof headerVariants> {
  eyebrow: string;
  title: string;
  description?: string;
  href?: string; // 👈 অপশনাল হওয়ায় এটি string | undefined হতে পারে
  ctaLabel?: string; // 👈 অপশনাল
  className?: string;
  hideCta?: boolean;
}

export function PreviewSectionHeader({
  eyebrow,
  title,
  description,
  href,
  ctaLabel,
  variant,
  theme,
  className = "",
  hideCta = false,
}: PreviewSectionHeaderProps) {
  const isCentered = variant === "center";

  return (
    <div className={cn(headerVariants({ variant, theme }), className)}>
      {/* 📝 Text Content Wrapper */}
      <div
        className={cn("flex w-full flex-col", isCentered ? "max-w-4xl items-center" : "max-w-3xl")}
      >
        {/* Eyebrow Badge */}
        {eyebrow && (
          <div className="border-primary/20 bg-primary/10 text-primary inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] font-bold tracking-[0.22em] uppercase select-none">
            <span className="bg-primary h-1.5 w-1.5 rounded-full" />
            <span>{eyebrow}</span>
          </div>
        )}

        {/* Section Title Heading */}
        <h2
          className={cn(
            "mt-4 font-sans text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-[2.6rem]",
            theme === "dark" ? "text-background" : "text-foreground"
          )}
        >
          {title}
        </h2>

        {/* Section Short Description Paragraph */}
        {description && (
          <p
            className={cn(
              "text-muted-foreground mt-4 text-sm leading-relaxed font-medium sm:text-base",
              isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {/* ⚡ Call-To-Action (CTA) Action Button Wrapper */}
      {!hideCta && href && (
        <div
          className={cn(
            "flex w-fit shrink-0 items-center transition-all duration-300",
            isCentered
              ? "mx-auto mt-2 justify-center"
              : variant === "stacked"
                ? "mt-2 justify-start"
                : variant === "minimal"
                  ? "mt-1 justify-start"
                  : "mt-4 justify-start md:mt-0 md:justify-end"
          )}
        >
          <Link
            href={href} // 👈 TypeScript এখন নিশ্চিত যে এখানে href কখনো undefined হবে না
            className="border-border/80 bg-muted/40 text-foreground shadow-3xs hover:border-primary/30 hover:text-primary hover:bg-background inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 hover:cursor-pointer"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>
        </div>
      )}
    </div>
  );
}
