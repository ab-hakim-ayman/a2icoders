"use client";

import { useMemo } from "react";
import { usePublishedCareers } from "../hooks/useCareer";
import { CareerCard } from "./CareerCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Career } from "../types/career.types";

export function CareerSection() {
  const { data, isLoading, error } = usePublishedCareers({ limit: 100 });

  const careers = useMemo<Career[]>(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    const res = data as any;
    return res.data?.data || res.data || [];
  }, [data]);

  const filters = useMemo(() => {
    const types = new Set<string>();
    const locations = new Set<string>();

    careers.forEach((item) => {
      if (item.type) types.add(item.type);
      if (item.location) locations.add(item.location);
    });

    const configs = [];

    if (types.size > 0) {
      configs.push({
        key: "type",
        placeholder: "Job Type",
        options: Array.from(types).map((t) => ({ label: t.replace("_", " "), value: t })),
      });
    }

    if (locations.size > 0) {
      configs.push({
        key: "location",
        placeholder: "Location",
        options: Array.from(locations).map((loc) => ({ label: loc, value: loc })),
      });
    }

    return configs;
  }, [careers]);

  return (
    <SectionEngine<Career>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter careers by keyword..."
      searchFields={(item) => [item.title, item.slug, item.shortDesc || "", item.location]}
      filters={filters}
      renderCard={(item) => <CareerCard career={item} className="h-full w-full" />}
    />
  );
}
