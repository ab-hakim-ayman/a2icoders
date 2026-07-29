"use client";

import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Hero } from "../types/hero.types";

export interface HeroCardProps extends React.HTMLAttributes<HTMLElement> {
  hero: Hero;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function HeroCard({
  hero,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: HeroCardProps) {
  if (hide || !hero) return null;

  const config: CardConfig<Hero> = {
    href: `/heroes/${hero.id}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    imageKey: "heroImage",
    actionLabel: "View details",
  };

  return (
    <CardEngine
      data={hero}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
