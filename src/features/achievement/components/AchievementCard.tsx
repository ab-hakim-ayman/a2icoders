"use client";

import { Award, CalendarDays } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Achievement } from "../types/achievement.types";
import I18n from "@/shared/components/I18n";

export interface AchievementCardProps extends React.HTMLAttributes<HTMLElement> {
  achievement: Achievement;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function AchievementCard({
  achievement,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: AchievementCardProps) {
  if (hide || !achievement) return null;

  const config: CardConfig<Achievement> = {
    href: `/achievements/${achievement.id}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    iconKey: "icon",
    isIcon: true,
    iconAlignment: "center",
    actionLabel: "View details",
    getMetaItems: (a) => [
      {
        icon: <Award className="text-primary h-3.5 w-3.5" />,
        text: a.icon || "Achievement",
      },
      ...(a.achievedAt
        ? [
          {
            icon: <CalendarDays className="h-3.5 w-3.5" />,
            text: new Date(a.achievedAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            }),
          },
        ]
        : []),
    ],
    getBadges: (a) => (a.issuer ? [{ label: a.issuer, variant: "emerald" as const }] : []),
  };

  return (
    <CardEngine
      data={achievement}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
