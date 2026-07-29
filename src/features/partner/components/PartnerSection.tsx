"use client";

import { usePublishedPartners } from "../hooks/usePartner";
import { PartnerCard } from "./PartnerCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Partner } from "../types/partner.types";

export function PartnerSection() {
  const { data, isLoading, error } = usePublishedPartners();

  return (
    <SectionEngine<Partner>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Search partners..."
      searchFields={(item) => [
        item.title,
        item.shortDesc || "",
        item.website || "",
        item.type || "",
      ]}
      renderCard={(item) => (
        <PartnerCard partner={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
