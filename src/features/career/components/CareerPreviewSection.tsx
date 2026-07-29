"use client";

import { useMemo } from "react";
import { PreviewSectionHeader } from "@/shared/components";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

import { CareerCard } from "./CareerCard";
import { usePublishedCareers } from "../hooks/useCareer";

const sectionVariants = cva("w-full transition-all duration-300 overflow-hidden", {
  variants: {
    variant: {
      classic: "bg-transparent",
      glassmorphic: "bg-transparent",
      brutalist: "bg-transparent",
      "gradient-glow": "bg-transparent",
      minimal: "bg-transparent",
    },
    size: {
      sm: "py-2",
      default: "py-4",
      lg: "py-6",
    },
  },
  defaultVariants: {
    variant: "classic",
    size: "default",
  },
});

interface CareerPreviewSectionProps extends VariantProps<typeof sectionVariants> {
  limit?: number;
  hideHeader?: boolean;
}

export function CareerPreviewSection({
  limit = 4,
  variant = "classic",
  size,
  hideHeader = false,
}: CareerPreviewSectionProps) {
  const { data, isLoading, error } = usePublishedCareers({ limit });

  const careers = useMemo(() => {
    return (data?.data || []).slice(0, 4);
  }, [data?.data]);

  if (isLoading) {
    return (
      <section className="bg-background 3xl:py-16 3xl:py-24 3xl:py-32 5xl:py-40 5xl:py-32 5xl:py-20 3xl:py-28 5xl:py-36 relative w-full overflow-hidden px-4 py-12 sm:px-6">
        <div className="container-custom">
          <Skeleton className="mb-4 h-6 w-32 rounded-full" />
          <Skeleton className="mb-8 h-10 w-full max-w-xl rounded-xl" />
          <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
            {[...Array(4)].map((_, i) => (
              <Skeleton
                key={i}
                className="h-64 w-full shrink-0 rounded-xl sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || careers.length === 0) return null;

  return (
    <section className="bg-background text-foreground 3xl:py-16 3xl:py-24 3xl:py-32 5xl:py-40 5xl:py-32 5xl:py-20 3xl:py-28 5xl:py-36 relative w-full overflow-hidden px-4 py-12 sm:px-6">
      {!hideHeader && (
        <div className="container-custom mb-8">
          <PreviewSectionHeader
            eyebrow="Careers"
            title="Build a career that's as exciting as the world we're shaping."
            description="Grow personally and professionally in a global company that helps you unlock your full potential."
            href="/careers"
            ctaLabel="All careers"
          />
        </div>
      )}

      <div className="container-custom">
        <div className={sectionVariants({ variant, size })}>
          {}
          <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
            {careers.map((career) => (
              <div
                key={career.id}
                className="flex w-full shrink-0 flex-col sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              >
                <CareerCard
                  career={career}
                  variant={(variant && variant !== "minimal" ? variant : "classic") as any}
                  layout="vertical"
                  size="md"
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
