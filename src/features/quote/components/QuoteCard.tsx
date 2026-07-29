"use client";

import { Quote, User } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import type { QuoteRecord } from "../types/quote.types";

function getDisplayName(quote: QuoteRecord): string {
  return quote.authorProfile?.fullName || quote.authorName || "Leadership";
}

function getDisplayDesignation(quote: QuoteRecord): string {
  return quote.authorProfile?.designation || quote.authorDesignation || "";
}

export interface QuoteCardProps extends React.HTMLAttributes<HTMLElement> {
  quote: QuoteRecord;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function QuoteCard({
  quote,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: QuoteCardProps) {
  if (hide || !quote) return null;

  const config: CardConfig<QuoteRecord> = {
    href: `/quotes/${quote.id}`,
    titleKey: "id",
    getTitle: () => quote.title || `Perspective from ${getDisplayName(quote)}`,
    getDescription: () => `"${quote.quote}"`,
    actionLabel: "Read more",
    getBadges: (q) => [
      ...(q.type ? [{ label: q.type }] : []),
      ...(q.isFeatured ? [{ label: "Featured", variant: "emerald" as const }] : []),
    ],
    getMetaItems: (q) => [
      {
        icon: <User className="h-3.5 w-3.5" />,
        text: getDisplayName(q),
      },
      ...(getDisplayDesignation(q)
        ? [
            {
              icon: <Quote className="h-3.5 w-3.5" />,
              text: getDisplayDesignation(q),
            },
          ]
        : []),
    ],
  };

  return (
    <CardEngine
      data={quote}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
