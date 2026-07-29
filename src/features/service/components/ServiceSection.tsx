"use client";

import { usePublishedServices } from "../hooks/useService";
import { ServiceCard } from "./ServiceCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Service } from "../types/service.types";

export function ServiceSection() {
  const { data, isLoading, error } = usePublishedServices();

  return (
    <SectionEngine<Service>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter services by keyword..."
      categoryKey="categories"
      renderCard={(item) => (
        <ServiceCard service={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
