import React from "react";
import { Users } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import { cn } from "@/lib/utils";

interface TeamCardProps {
  team: {
    id: string;
    title: string;
    slug: string;
    shortDesc?: string | null;
    heroImage?: string | null;
    type: string;
    members?: { isVisible: boolean }[];
    _count?: {
      members: number;
    } | null;
  };
  className?: string;
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "vertical";
  variant?: any;
}

export function TeamCard({ team, className, size = "md", layout }: TeamCardProps) {
  const visibleMembers = team.members?.filter((m) => m.isVisible).length || 0;

  return (
    <CardEngine
      data={team}
      size={size}
      layout={layout}
      mediaPosition="top"
      imageBleed="edge-to-edge"
      shadow="md"
      className={cn("border border-border/80 hover:border-primary/50 transition-all", className)}
      config={{
        href: (item) => `/teams/${item.slug}`,
        titleKey: "title",
        descriptionKey: "shortDesc",
        imageKey: "heroImage",
        actionLabel: "View team",
        getBadges: (item) => [{ label: item.type?.split("_").join(" ") }],
        getMetaItems: (item) =>
          item._count
            ? [
              {
                icon: <Users className="h-3.5 w-3.5" />,
                text: `${visibleMembers} visible members`,
              },
            ]
            : [],
      }}
    />
  );
}
