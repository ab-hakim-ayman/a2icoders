"use client";

import { BriefcaseBusiness, MapPin } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Career } from "../types/career.types";

function formatCareerType(value: string) {
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export interface CareerCardProps extends React.HTMLAttributes<HTMLElement> {
  career: Career;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function CareerCard({
  career,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: CareerCardProps) {
  if (hide || !career) return null;

  const config: CardConfig<Career> = {
    href: `/careers/${career.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    actionLabel: "View role",
    getMetaItems: (c) => [
      {
        icon: <MapPin className="h-3 w-3 shrink-0" />,
        text: c.location,
      },
      {
        icon: <BriefcaseBusiness className="h-3 w-3 shrink-0" />,
        text: formatCareerType(c.type),
      },
    ],
  };

  return (
    <CardEngine
      data={career}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
