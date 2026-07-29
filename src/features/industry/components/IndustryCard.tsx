"use client";

import { Briefcase, Layers } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Industry } from "../types/industry.types";

export interface IndustryCardProps extends React.HTMLAttributes<HTMLElement> {
  industry: Industry;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function IndustryCard({
  industry,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: IndustryCardProps) {
  if (hide || !industry) return null;

  const config: CardConfig<Industry> = {
    href: `/industries/${industry.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    imageKey: "cardImage",
    actionLabel: "Explore",
    getMetaItems: (i) =>
      i._count
        ? [
            {
              icon: <Layers className="h-3.5 w-3.5" />,
              text: `${i._count.services} services`,
            },
            {
              icon: <Briefcase className="h-3.5 w-3.5" />,
              text: `${i._count.projects} projects`,
            },
          ]
        : [],
  };

  return (
    <CardEngine
      data={industry}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
