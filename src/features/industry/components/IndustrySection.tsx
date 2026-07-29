"use client";

import { usePublishedIndustries } from "../hooks/useIndustry";
import { IndustryCard } from "./IndustryCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Industry } from "../types/industry.types";

interface IndustrySectionProps {
  limit?: number;
}

export function IndustrySection({ limit = 100 }: IndustrySectionProps) {
  const { data, isLoading, error } = usePublishedIndustries(limit);

  return (
    <SectionEngine<Industry>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Search industries..."
      renderCard={(item) => (
        <IndustryCard industry={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
