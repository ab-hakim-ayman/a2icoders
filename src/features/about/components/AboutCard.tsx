"use client";

import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { About } from "../types/about.types";

export interface AboutCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "about"> {
  about: About;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function AboutCard({
  about,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: AboutCardProps) {
  if (hide || !about) return null;

  const config: CardConfig<About> = {
    href: `/about/${about.id}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    imageKey: "heroImage",
    actionLabel: "View details",
  };

  return (
    <CardEngine
      data={about}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
