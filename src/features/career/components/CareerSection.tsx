"use client";

import { usePublishedCareers } from "../hooks/useCareer";
import { CareerCard } from "./CareerCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Career } from "../types/career.types";

export function CareerSection() {
  const { data, isLoading, error } = usePublishedCareers({ limit: 100 });

  return (
    <SectionEngine<Career>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter careers by keyword..."
      searchFields={(item) => [item.title, item.slug, item.shortDesc || "", item.location]}
      renderCard={(item) => <CareerCard career={item} className="h-full w-full" />}
    />
  );
}
