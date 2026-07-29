"use client";

import { usePublishedEvents } from "../hooks/useEvent";
import { EventCard } from "./EventCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Event } from "../types/event.types";

export function EventSection() {
  const { data, isLoading, error } = usePublishedEvents();

  return (
    <SectionEngine<Event>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter events by keyword..."
      searchFields={(item) => [item.title, item.slug, item.shortDesc || "", item.location || ""]}
      renderCard={(item) => (
        <EventCard event={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
