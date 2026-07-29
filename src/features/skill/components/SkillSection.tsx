"use client";

import { usePublishedSkills } from "../hooks/useSkill";
import { SkillCard } from "./SkillCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Skill } from "../types/skill.types";

export function SkillSection() {
  const { data, isLoading, error } = usePublishedSkills(undefined);

  return (
    <SectionEngine<Skill>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter skills by keyword..."
      categoryKey="categories"
      renderCard={(item) => (
        <SkillCard skill={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
