"use client";

import { useMemo } from "react";
import { PreviewSectionHeader } from "@/shared/components";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

import { TeamCard } from "./TeamCard";
import { usePublishedTeams } from "../hooks/useTeam";
import { Team } from "../types/team.types";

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
  hideHeader?: boolean;
}

export function TeamPreviewSection({
  limit = 4,
  variant = "classic",
  size,
  hideHeader = false,
}: TeamPreviewSectionProps) {
  const { data, isLoading, error } = usePublishedTeams({ limit });

  const teams = useMemo(() => data?.data || [], [data?.data]);

  if (isLoading) {
    return (
      <section className={cn("relative w-full px-4 sm:px-6", sectionVariants({ variant, size }))}>
        <div className="container-custom">
          <div className="mb-10 flex w-full flex-col items-center justify-center space-y-3 text-center">
            <Skeleton className="h-4 w-24 rounded-full" />
            <Skeleton className="h-9 w-64 rounded-lg" />
          </div>

          <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8 gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="w-full">
                <Skeleton className="h-64 w-full rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || teams.length === 0) return null;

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
              eyebrow="Team groups"
              title="Core groups organized for scale and delivery."
              description="Preview cards highlight a few public teams, while the dedicated teams page keeps the full structure."
              href="/teams"
              ctaLabel="Explore all teams"
            />
          </div>
        )}

        <div className="mx-auto grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8 gap-6">
          {teams.map((team: Team) => (
            <div key={team.id} className="w-full">
              <TeamCard team={team} variant={variant} size="default" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
