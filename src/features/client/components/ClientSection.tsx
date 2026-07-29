"use client";

import { usePublishedClients } from "../hooks/useClient";
import { ClientCard } from "./ClientCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Client } from "../types/client.types";

export function ClientSection() {
  const { data, isLoading, error } = usePublishedClients();

  return (
    <SectionEngine<Client>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Search clients..."
      searchFields={(item) => [item.title, item.slug, item.shortDesc || "", item.website || ""]}
      renderCard={(item) => <ClientCard client={item} className="h-full w-full" />}
    />
  );
}
