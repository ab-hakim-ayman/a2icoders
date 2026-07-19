"use client";

import Image from "next/image";
import { ChevronRight, Sparkles } from "lucide-react";
import { PreviewSectionHeader } from "@/shared/components";
import { Link } from "@/shared/i18n";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { usePublishedSpecializations } from "../hooks/useSpecialization";

const sectionVariants = cva(
  "relative w-full transition-all duration-300 overflow-hidden flex justify-center items-center mx-auto",
  {
    variants: {
      variant: {
        classic: "bg-background border-border shadow-xs",
        glassmorphic: "bg-background/60 backdrop-blur-md border-border/60 shadow-xs",
        brutalist:
          "bg-background border-3 border-foreground shadow-[4px_4px_0px_0px_hsl(var(--foreground))] rounded-none",
        "gradient-glow":
          "bg-background border-border shadow-brand relative after:absolute after:bottom-0 after:left-1/4 after:w-1/2 after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-primary/30 after:to-transparent",
        minimal: "bg-transparent border-0 shadow-none p-0",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

const containerVariants = cva(
  "container-custom flex flex-col items-center justify-center text-center",
  {
    variants: {
      size: {
        sm: "py-12",
        default: "py-16",
        lg: "py-20",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

interface SpecializationPreviewSectionProps
  extends VariantProps<typeof sectionVariants>, VariantProps<typeof containerVariants> {
  limit?: number;
}

function isMediaUrl(value?: string | null) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value.trim());
}

function truncate(input: string, maxLength: number) {
  if (input.length <= maxLength) return input;
  return input.slice(0, maxLength).trimEnd() + "...";
}

function cleanExcerpt(input: string | null | undefined) {
  return (input || "")
    .replace(/<img\b[^>]*>/gi, "")
    .replace(/!\[[^\]]*]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|\/)[^)]+\)/gi, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/\b(?:https?:\/\/|www\.)[^\s<]+/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function SpecializationPreviewSection({
  limit = 8,
  variant,
  size,
}: SpecializationPreviewSectionProps) {
  const { data, isLoading, error } = usePublishedSpecializations();
  const specializations = (data?.data || []).slice(0, limit);

  if (isLoading) {
    return (
      <section className={sectionVariants({ variant })}>
        <div className={containerVariants({ size })}>
          <div className="bg-surface-elevated/50 mb-8 h-10 w-64 animate-pulse rounded" />
          <div className="mt-10 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="w-full">
                <div
                  className="border-border bg-surface-elevated/30 mx-auto h-[420px] w-full max-w-[290px] animate-pulse rounded-xl border"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || specializations.length === 0) return null;

  return (
    <section
      className={cn(
        "relative isolate mx-auto justify-center overflow-hidden",
        sectionVariants({ variant })
      )}
    >
      <div className={containerVariants({ size })}>
        {}
        <div className="flex w-full flex-col items-center justify-center text-center">
          <PreviewSectionHeader
            variant="center"
            eyebrow="Specializations"
            title="Deep technical expertise across modern systems"
            description="Public specialization tracks presented as a compact preview layer, independent from the full archive."
            href="/specializations"
            ctaLabel="All specializations"
          />
        </div>

        {}
        <div className="mx-auto mt-12 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 gap-6">
          {specializations.map((spec) => {
            const excerpt = cleanExcerpt(spec.shortDesc);
            const rawImage = spec.heroImage?.trim();
            const imageUrl = rawImage && isMediaUrl(rawImage) ? rawImage : null;
            const rawIcon = spec.icon?.trim();
            const iconText = rawIcon && !isMediaUrl(rawIcon) ? rawIcon : null;
            const specHref = `/specializations/${spec.id}`;
            const imageAlt = spec.heroImageAlt || spec.title;

            return (
              <div key={spec.id} className="w-full">
                <article
                  className="group border-border/70 bg-card shadow-3xs relative isolate z-0 mx-auto h-[420px] w-full max-w-[290px] cursor-pointer overflow-hidden rounded-none sm:rounded-lg border transition-all duration-400 ease-out lg:hover:-translate-y-1.5 lg:hover:shadow-md"
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-all duration-700 ease-out motion-reduce:transition-none lg:group-hover:scale-105"
                    />
                  ) : (
                    <div className="bg-surface-elevated/40 absolute inset-0 transition-all duration-700 ease-out lg:group-hover:scale-105" />
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-b from-black/40 via-black/10 to-black/85 transition-opacity duration-500 lg:group-hover:opacity-90"
                  />

                  {!imageUrl && (
                    <Sparkles className="text-background/20 absolute right-6 bottom-6 h-9 w-9 transition-opacity duration-500 lg:group-hover:opacity-0" />
                  )}

                  <div className="relative flex h-full flex-col p-6">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.18em] text-white/75 uppercase transition-colors duration-500 lg:group-hover:text-white/90">
                        {iconText || "Specialization"}
                      </p>
                      <h3 className="mt-5 text-2xl leading-[1.12] font-semibold tracking-[-0.045em] text-white transition-colors duration-500 lg:group-hover:text-white sm:text-[1.7rem]">
                        {spec.title}
                      </h3>
                    </div>

                    <div className="mt-auto">
                      <div className="transition-all duration-500 ease-out motion-reduce:transition-none lg:translate-y-6 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                        <p className="text-sm leading-6 text-white/80 transition-colors duration-500 lg:group-hover:text-white/90">
                          {truncate(excerpt || "No Description", 120)}
                        </p>
                      </div>

                      <Link
                        href={specHref}
                        className="group/expand focus-visible:ring-primary focus-visible:ring-offset-background mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white outline-hidden transition-all duration-500 focus-visible:ring-2 focus-visible:ring-offset-4 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-hover:text-white"
                      >
                        <I18n>Explore Spec</I18n>
                        <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/expand:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
