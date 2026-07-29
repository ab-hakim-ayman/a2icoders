"use client";

import { usePublishedAchievements } from "../hooks/useAchievement";
import { AchievementCard } from "./AchievementCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Achievement } from "../types/achievement.types";

export function AchievementSection() {
  const { data, isLoading, error } = usePublishedAchievements();

  return (
    <SectionEngine<Achievement>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter achievements by keyword..."
      searchFields={(item) => [item.title, item.issuer, item.shortDesc || ""]}
      renderCard={(item) => (
        <AchievementCard achievement={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
