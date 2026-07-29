"use client";

import { Star } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Testimonial } from "../types/testimonial.types";

export interface TestimonialCardProps extends React.HTMLAttributes<HTMLElement> {
  testimonial: Testimonial;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function TestimonialCard({
  testimonial,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: TestimonialCardProps) {
  if (hide || !testimonial) return null;

  const config: CardConfig<Testimonial> = {
    href: `/testimonials/${testimonial.id}`,
    titleKey: "authorName",
    getDescription: (t) => `"${t.message}"`,
    imageKey: "authorImage",
    actionLabel: "Details",
    getMetaItems: (t) => [
      ...(t.authorPosition
        ? [
            {
              icon: <Star className="h-3.5 w-3.5" />,
              text: t.authorPosition,
            },
          ]
        : []),
    ],
    getBadges: (t) => [
      {
        label: `${t.rating}/5`,
        variant: "amber" as const,
      },
      ...(t.isFeatured ? [{ label: "Featured", variant: "emerald" as const }] : []),
    ],
  };

  return (
    <CardEngine
      data={testimonial}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
