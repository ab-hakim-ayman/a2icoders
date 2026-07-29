"use client";

import { usePublishedTechnologies } from "../hooks/useTechnology";
import { TechnologyCard } from "./TechnologyCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Technology } from "../types/technology.types";

export function TechnologySection() {
  const { data, isLoading, error } = usePublishedTechnologies(undefined);

  return (
    <SectionEngine<Technology>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter technologies by keyword..."
      categoryKey="categories"
      renderCard={(item) => (
        <TechnologyCard technology={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
