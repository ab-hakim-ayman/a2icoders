"use client";

import { usePublishedTeams } from "../hooks/useTeam";
import { TeamCard } from "./TeamCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Team } from "../types/team.types";

export function TeamSection() {
  const { data, isLoading, error } = usePublishedTeams({ limit: 100 });

  return (
    <SectionEngine<Team>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter teams by keyword..."
      searchFields={(item) => [item.title, item.shortDesc || ""]}
      renderCard={(item) => (
        <TeamCard team={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
