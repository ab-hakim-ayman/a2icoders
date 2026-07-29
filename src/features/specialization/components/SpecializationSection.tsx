"use client";

import { usePublishedSpecializations } from "../hooks/useSpecialization";
import { SpecializationCard } from "./SpecializationCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Specialization } from "../types/specialization.types";

export function SpecializationSection() {
  const { data, isLoading, error } = usePublishedSpecializations();

  return (
    <SectionEngine<Specialization>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Search specializations..."
      renderCard={(item) => (
        <SpecializationCard
          specialization={item}
          variant="classic"
          size="md"
          className="h-full w-full"
        />
      )}
    />
  );
}
