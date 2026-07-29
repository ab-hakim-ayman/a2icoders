"use client";

import { useMemo } from "react";
import { PreviewSectionHeader } from "@/shared/components";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

import { TeamCard } from "./TeamCard";
import { usePublishedTeams } from "../hooks/useTeam";
import type { Team } from "../types/team.types"; // 👈 আপনার প্রজেক্টের Team টাইপ নিশ্চিত করুন

const sectionVariants = cva(
  "relative w-full transition-all duration-500 overflow-hidden flex justify-center items-center mx-auto",
  {
    variants: {
      variant: {
        classic: "bg-transparent",
        glassmorphic: "bg-transparent",
        brutalist: "bg-transparent",
        "gradient-glow": "bg-transparent",
        minimal: "bg-transparent",
      },
      size: {
        sm: "py-6",
        default: "py-12",
        lg: "py-16",
      },
    },
    defaultVariants: {
      variant: "classic",
      size: "default",
    },
  }
);

interface TeamPreviewSectionProps extends VariantProps<typeof sectionVariants> {
  limit?: number;

  // 🟢 ১. যেকোনো Details Page থেকে কাস্টম টিম অ্যারে পাস করার প্রপ্স
  items?: Team[];
  teams?: Team[]; // Legacy prop alias

  // 🟢 ২. কাস্টম হেডার কনফিগারেশন প্রপ্স
  eyebrow?: string;
  title?: string;
  description?: string;
  href?: string;
  ctaLabel?: string;
  hideHeader?: boolean;
}

export function TeamPreviewSection({
  limit = 4,
  items: externalItems,
  teams: legacyTeams,
  eyebrow = "Team groups",
  title = "Core groups organized for scale and delivery.",
  description = "Preview cards highlight a few public teams, while the dedicated teams page keeps the full structure.",
  href = "/teams",
  ctaLabel = "Explore all teams",
  variant = "classic",
  size,
  hideHeader = false,
}: TeamPreviewSectionProps) {
  const requestedLimit = Math.max(limit, 1);
  const initialItems = externalItems || legacyTeams;

  // 🎯 যদি বাইর থেকে items/teams না আসে, কেবল তখনই API ফেচ হবে
  const shouldFetch = !initialItems;

  const {
    data,
    isLoading: isApiLoading,
    error,
  } = usePublishedTeams(shouldFetch ? { limit: requestedLimit } : undefined);

  const teams = useMemo<Team[]>(() => {
    if (initialItems) {
      return [...initialItems].slice(0, requestedLimit);
    }

    const rawList = (data?.data || (Array.isArray(data) ? data : [])) as Team[];
    return [...rawList].slice(0, requestedLimit);
  }, [initialItems, data, requestedLimit]);

  const isLoading = shouldFetch && isApiLoading;

  if (isLoading) {
    return (
      <section className={cn("relative w-full px-4 sm:px-6", sectionVariants({ variant, size }))}>
        <div className="container-custom">
          {!hideHeader && (
            <div className="mb-10 flex w-full flex-col items-center justify-center space-y-3 text-center">
              <Skeleton className="h-4 w-24 rounded-full" />
              <Skeleton className="h-9 w-64 rounded-lg" />
            </div>
          )}

          <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
            {Array.from({ length: Math.min(requestedLimit, 4) }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-64 w-full shrink-0 rounded-xl sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 🎯 এরর থাকলে বা কোনো টিম ডাটা না থাকলে পুরো সেকশনটি অটোমেটিক হাইড থাকবে
  if ((shouldFetch && error) || teams.length === 0) return null;

  return (
    <section
      className={cn(
        "bg-background text-foreground relative w-full overflow-hidden px-4 transition-all duration-300 sm:px-6",
        sectionVariants({ variant, size })
      )}
    >
      <div className="container-custom">
        {variant !== "minimal" && variant !== "brutalist" && (
          <div
            aria-hidden="true"
            className="bg-primary/5 pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          />
        )}

        {!hideHeader && (
          <div className="mb-10 flex w-full flex-col items-center justify-center text-center">
            <PreviewSectionHeader
              variant="center"
              eyebrow={eyebrow}
              title={title}
              description={description}
              href={href}
              ctaLabel={ctaLabel}
            />
          </div>
        )}

        <div className="mx-auto flex w-full flex-wrap items-stretch justify-center gap-6">
          {teams.map((team: Team, index: number) => (
            <div
              key={team.id ? String(team.id) : index}
              className="flex w-full shrink-0 flex-col sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
            >
              <TeamCard
                team={team}
                variant={(variant && variant !== "minimal" ? variant : "classic") as any}
                size="md"
                className="h-full w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
