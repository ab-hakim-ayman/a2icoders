"use client";

import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";

export interface TechnologyCardProps extends React.HTMLAttributes<HTMLElement> {
  technology: {
    title: string;
    logo?: string | null;
  };
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function TechnologyCard({
  technology,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: TechnologyCardProps) {
  if (hide || !technology) return null;

  const config: CardConfig<{ title: string; logo?: string | null }> = {
    href: `/technologies/${technology.title}`,
    titleKey: "title",
    logoKey: "logo",
    isLogo: true,
    logoAlignment: "start",
    actionLabel: "View details",
  };

  return (
    <CardEngine
      data={technology}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
