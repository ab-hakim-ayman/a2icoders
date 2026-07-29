"use client";

import { Settings } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Service } from "../types/service.types";

export interface ServiceCardProps extends React.HTMLAttributes<HTMLElement> {
  service: Service;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  description?: string;
  detailHref?: string;
  actionHref?: string;
  actionLabel?: string;
  hide?: boolean;
}

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

export function ServiceCard({
  service,
  description,
  detailHref,
  actionHref,
  actionLabel,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: ServiceCardProps) {
  if (hide || !service) return null;

  const config: CardConfig<Service> = {
    href: actionHref || detailHref || `/services/${service.slug}`,
    titleKey: "title",
    getDescription: () => description || service.shortDesc || "",
    imageKey: "heroImage",
    actionLabel: actionLabel || "View details",
    getBadges: (s) =>
      s.icon && !isImageLike(s.icon) && s.icon.length <= 3 ? [{ label: s.icon }] : [],
  };

  return (
    <CardEngine
      data={service}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
