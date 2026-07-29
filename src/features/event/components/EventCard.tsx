"use client";

import { CalendarDays, MapPin, Tag } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import I18n from "@/shared/components/I18n";
import { Event } from "../types/event.types";

export interface EventCardProps extends React.HTMLAttributes<HTMLElement> {
  event: Event;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function EventCard({
  event,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: EventCardProps) {
  if (hide || !event) return null;

  const config: CardConfig<Event> = {
    href: `/events/${event.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    imageKey: "cardImage",
    actionLabel: "View details",
    getMetaItems: (e) => [
      {
        icon: <CalendarDays className="text-primary h-3.5 w-3.5" />,
        text: new Date(e.startsAt).toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      },
      ...(e.location
        ? [
            {
              icon: <MapPin className="h-3.5 w-3.5" />,
              text: e.location,
            },
          ]
        : []),
    ],
    getBadges: (e) => [
      ...(e.isFree ? [{ label: "Free", variant: "emerald" as const }] : []),
      ...(e.format ? [{ label: e.format }] : []),
    ],
  };

  return (
    <CardEngine
      data={event}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
