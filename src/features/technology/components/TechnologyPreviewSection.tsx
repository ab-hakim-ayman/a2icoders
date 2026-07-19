"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { PreviewSectionHeader } from "@/shared/components";
import { Link } from "@/shared/i18n";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { usePublishedTechnologies } from "../hooks/useTechnology";
import { Technology } from "../types/technology.types";

const sectionVariants = cva(
  "relative w-full container-custom transition-all duration-300 overflow-hidden flex justify-center items-center mx-auto",
  {
    variants: {
      variant: {
        classic: "bg-background border-border shadow-2xs",
        glassmorphic: "bg-card/40 backdrop-blur-md border-border/60 shadow-xs",
        brutalist:
          "bg-background border-3 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none",
        "gradient-glow":
          "bg-background border-border shadow-[0_0_50px_-20px_rgba(var(--primary),0.1)] relative after:absolute after:bottom-0 after:left-1/4 after:w-1/2 after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-primary/30 after:to-transparent",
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
        sm: "py-8 md:py-12 lg:py-16 3xl:py-20 5xl:py-24",
        default: "py-12 md:py-16 lg:py-20 3xl:py-24 5xl:py-28",
        lg: "py-16 md:py-24 lg:py-28 3xl:py-32 5xl:py-36",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

interface TechnologyPreviewSectionProps
  extends VariantProps<typeof sectionVariants>, VariantProps<typeof containerVariants> {
  limit?: number;
}

function isImageSource(value?: string | null) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

function getFallbackLabel(technology: Technology) {
  const rawIcon = technology.logo?.trim();
  if (rawIcon && !isImageSource(rawIcon)) return rawIcon;
  return "T";
}

function TechnologyCard({ technology }: { technology: Technology }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImageIcon = isImageSource(technology.logo) && !imageFailed;
  const fallbackLabel = getFallbackLabel(technology);

  return (
    <Link
      href={`/technologies/${technology.id}`}
      className="group border-border bg-card/50 shadow-3xs hover:border-primary/40 hover:bg-card focus-visible:ring-primary/20 mx-auto flex h-[104px] w-full flex-col items-center justify-center gap-2.5 rounded-lg border px-3 py-4 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xs focus-visible:ring-2 focus-visible:outline-hidden"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center transition-all duration-300 group-hover:scale-105">
        {hasImageIcon ? (
          <Image
            src={technology.logo!}
            alt={`${technology.title} logo`}
            fill
            sizes="40px"
            unoptimized
            className="object-contain p-0.5 opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="text-muted-foreground group-hover:text-primary max-w-full truncate px-1 text-[10px] font-bold tracking-wider transition-colors">
            {fallbackLabel}
          </span>
        )}
      </div>

      <p className="text-foreground/85 group-hover:text-primary line-clamp-1 max-w-full text-xs font-semibold tracking-tight transition-colors duration-300">
        {technology.title}
      </p>
    </Link>
  );
}

export function TechnologyPreviewSection({
  limit = 56,
  variant,
  size,
}: TechnologyPreviewSectionProps) {
  const safeLimit = Math.min(Math.max(limit, 1), 56);
  const { data, isLoading, error } = usePublishedTechnologies(undefined, safeLimit);

  const technologies = useMemo(() => data?.data || [], [data?.data]);

  if (isLoading) {
    return (
      <section className={sectionVariants({ variant })}>
        <div className={containerVariants({ size })}>
          <Skeleton className="h-5 w-28 self-center rounded" />
          <Skeleton className="mt-4 h-11 max-w-2xl self-center rounded" />

          <div className="mt-10 md:mt-14 lg:mt-16 3xl:mt-20 5xl:mt-24 grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 3xl:grid-cols-10 4xl:grid-cols-12 5xl:grid-cols-16 gap-3">
            {Array.from({ length: 16 }).map((_, index) => (
              <div
                key={index}
                className="w-full border-border bg-surface-elevated/20 mx-auto flex h-[104px] flex-col items-center justify-center gap-3 rounded-none sm:rounded-lg border p-3"
              >
                <Skeleton className="h-10 w-10 rounded-md" />
                <Skeleton className="h-3 w-16 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || technologies.length === 0) return null;

  return (
    <section
      className={cn(
        "relative isolate mx-auto w-full justify-center overflow-hidden",
        sectionVariants({ variant })
      )}
    >
      <div className={containerVariants({ size })}>
        <div
          aria-hidden="true"
          className="bg-primary/5 pointer-events-none absolute top-12 -left-28 h-64 w-64 rounded-full blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="bg-primary/5 pointer-events-none absolute -right-28 bottom-0 h-72 w-72 rounded-full blur-[140px]"
        />

        <div className="flex w-full flex-col items-center justify-center text-center">
          <PreviewSectionHeader
            variant="center"
            eyebrow="Technologies"
            title="Our technology capabilities"
            description="We use a practical mix of proven platforms, modern frameworks, cloud tools, and quality practices to build dependable digital products."
            href="/technologies"
            ctaLabel="All technologies"
          />
        </div>

        <div className="mx-auto mt-10 md:mt-14 lg:mt-16 3xl:mt-20 5xl:mt-24 grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 3xl:grid-cols-10 4xl:grid-cols-12 5xl:grid-cols-16 gap-3">
          {technologies.map((technology) => (
            <div key={technology.id} className="w-full">
              <TechnologyCard technology={technology} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
