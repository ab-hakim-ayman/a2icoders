"use client";

import { useMemo } from "react";
import { usePublishedTeams } from "../hooks/useTeam";
import { TeamCard } from "./TeamCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Team } from "../types/team.types";

export function TeamSection() {
  const { data, isLoading, error } = usePublishedTeams({ limit: 100 });

  const teams = useMemo<Team[]>(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    const res = data as any;
    return res.data?.data || res.data || [];
  }, [data]);

  const filters = useMemo(() => {
    const types = new Set<string>();

    teams.forEach((item) => {
      if (item.type) types.add(item.type);
    });

    const configs = [];

    if (types.size > 0) {
      configs.push({
        key: "type",
        placeholder: "Type",
        options: Array.from(types).map((t) => ({ label: t.replace("_", " "), value: t })),
      });
    }

    return configs;
  }, [teams]);

  return (
    <SectionEngine<Team>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter teams by keyword..."
      searchFields={(item) => [item.title, item.shortDesc || ""]}
      filters={filters}
      renderCard={(item) => (
        <TeamCard team={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
