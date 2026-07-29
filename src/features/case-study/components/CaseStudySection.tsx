"use client";

import { usePublishedCaseStudies } from "../hooks/useCaseStudy";
import { CaseStudyCard } from "./CaseStudyCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { CaseStudy } from "../types/case-study.types";

export function CaseStudySection() {
  const { data, isLoading, error } = usePublishedCaseStudies();

  return (
    <SectionEngine<CaseStudy>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter case studies by keyword..."
      categoryKey="categories"
      renderCard={(item) => (
        <CaseStudyCard caseStudy={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
