"use client";

import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Skill } from "../types/skill.types";

export interface SkillCardProps extends React.HTMLAttributes<HTMLElement> {
  skill: Skill;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function SkillCard({
  skill,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: SkillCardProps) {
  if (hide || !skill) return null;

  const config: CardConfig<Skill> = {
    href: `/skills/${skill.id}`,
    titleKey: "title",
    iconKey: "icon",
    isIcon: true,
    iconAlignment: "center",
    actionLabel: "View details",
  };

  return (
    <CardEngine
      data={skill}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
