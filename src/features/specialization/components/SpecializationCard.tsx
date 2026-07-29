"use client";

import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import type { Specialization } from "../types/specialization.types";

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

export interface SpecializationCardProps extends React.HTMLAttributes<HTMLElement> {
  specialization: Specialization;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function SpecializationCard({
  specialization,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: SpecializationCardProps) {
  if (hide || !specialization) return null;

  const config: CardConfig<Specialization> = {
    href: `/specializations/${specialization.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    imageKey: "icon",
    actionLabel: "Learn more",
    getBadges: (s) =>
      s.icon && !isImageLike(s.icon) && s.icon.length <= 3 ? [{ label: s.icon }] : [],
  };

  return (
    <CardEngine
      data={specialization}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
