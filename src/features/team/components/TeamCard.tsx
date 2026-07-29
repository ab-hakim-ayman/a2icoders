"use client";

import { Users, Layers } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Team } from "../types/team.types";

export interface TeamCardProps extends React.HTMLAttributes<HTMLElement> {
  team: Team;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function TeamCard({
  team,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: TeamCardProps) {
  if (hide || !team) return null;

  const visibleMembers = team.members?.filter((m) => m.isVisible).length || 0;

  const config: CardConfig<Team> = {
    href: `/teams/${team.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    actionLabel: "View team",
    getBadges: (t) => [{ label: t.type?.split("_").join(" ") }],
    getMetaItems: (t) =>
      t._count
        ? [
            {
              icon: <Users className="h-3.5 w-3.5" />,
              text: `${visibleMembers} visible members`,
            },
          ]
        : [],
  };

  return (
    <CardEngine
      data={team}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
