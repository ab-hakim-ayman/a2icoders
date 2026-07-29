"use client";

import { Briefcase, Star } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Project } from "../types/project.types";

export interface ProjectCardProps extends React.HTMLAttributes<HTMLElement> {
  project: Project;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function ProjectCard({
  project,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: ProjectCardProps) {
  if (hide || !project) return null;

  const config: CardConfig<Project> = {
    href: `/projects/${project.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    imageKey: "cardImage",
    actionLabel: "View details",
    getMetaItems: (p) => [
      ...(p.client?.title
        ? [
            {
              icon: <Briefcase className="h-3.5 w-3.5" />,
              text: p.client.title,
            },
          ]
        : []),
      ...(p.isFeatured
        ? [
            {
              icon: <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />,
              text: "Featured",
            },
          ]
        : []),
    ],
    getBadges: (p) =>
      p.technologies?.slice(0, 4).map((t) => ({
        label: t.title,
      })) || [],
  };

  return (
    <CardEngine
      data={project}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
