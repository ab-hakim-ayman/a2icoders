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
      <section className="bg-background relative w-full overflow-hidden px-4 py-12 3xl:py-16 3xl:py-24 3xl:py-32 5xl:py-40 5xl:py-32 5xl:py-20 3xl:py-28 5xl:py-36 sm:px-6">
        <div className="container-custom">
          <Skeleton className="mb-4 h-6 w-32 rounded-full" />
          <Skeleton className="mb-8 h-10 w-full max-w-xl rounded-xl" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-6 5xl:grid-cols-8">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-64 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || careers.length === 0) return null;

  return (
    <section className="bg-background text-foreground relative w-full overflow-hidden px-4 py-12 3xl:py-16 3xl:py-24 3xl:py-32 5xl:py-40 5xl:py-32 5xl:py-20 3xl:py-28 5xl:py-36 sm:px-6">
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
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-6 5xl:grid-cols-8">
            {careers.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
                variant={variant}
                layout="vertical"
                size="default"
                showStatus={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
