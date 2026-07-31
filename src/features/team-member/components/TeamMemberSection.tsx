"use client";

import { useMemo } from "react";
import { usePublishedTeamMembers } from "../hooks/useTeamMember";
import { TeamMemberCard } from "./TeamMemberCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { TeamMember } from "../types/team-member.types";

export function TeamMemberSection() {
  const { data, isLoading, error } = usePublishedTeamMembers();

  const members = useMemo<TeamMember[]>(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    const res = data as any;
    return res.data?.data || res.data || [];
  }, [data]);

  const filters = useMemo(() => {
    const roles = new Set<string>();
    const teams = new Set<string>();

    members.forEach((member) => {
      if (member.role) roles.add(member.role);
      if (member.team?.title) teams.add(member.team.title);
    });

    const configs = [];

    if (roles.size > 0) {
      configs.push({
        key: "role",
        placeholder: "Role",
        options: Array.from(roles).map((role) => ({ label: role, value: role })),
      });
    }

    if (teams.size > 0) {
      configs.push({
        key: "team.title",
        placeholder: "Team",
        options: Array.from(teams).map((team) => ({ label: team, value: team })),
      });
    }

    return configs;
  }, [members]);

  return (
    <SectionEngine<TeamMember>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter team members by keyword..."
      searchFields={(item) => [item.user?.name || "", item.role, item.team?.title || ""]}
      filters={filters}
      renderCard={(item) => (
        <TeamMemberCard member={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
