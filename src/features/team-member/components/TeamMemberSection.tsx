"use client";

import { usePublishedTeamMembers } from "../hooks/useTeamMember";
import { TeamMemberCard } from "./TeamMemberCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { TeamMember } from "../types/team-member.types";

export function TeamMemberSection() {
  const { data, isLoading, error } = usePublishedTeamMembers();

  return (
    <SectionEngine<TeamMember>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter team members by keyword..."
      searchFields={(item) => [item.user?.name || "", item.role, item.team?.title || ""]}
      renderCard={(item) => (
        <TeamMemberCard member={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
