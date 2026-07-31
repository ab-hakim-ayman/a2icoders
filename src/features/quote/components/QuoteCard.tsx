import React from "react";
import { Quote, User } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import { cn } from "@/lib/utils";

interface QuoteCardProps {
  quote: {
    id: string;
    title?: string | null;
    quote: string;
    type: string;
    isFeatured: boolean;
    authorName?: string | null;
    authorDesignation?: string | null;
    authorPhoto?: string | null;
    authorProfile?: {
      fullName?: string | null;
      designation?: string | null;
    } | null;
  };
  className?: string;
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "vertical";
  variant?: any;
}

function getDisplayName(q: QuoteCardProps["quote"]): string {
  return q.authorProfile?.fullName || q.authorName || "Leadership";
}

function getDisplayDesignation(q: QuoteCardProps["quote"]): string {
  return q.authorProfile?.designation || q.authorDesignation || "";
}

export function QuoteCard({ quote, className, size = "md", layout }: QuoteCardProps) {
  return (
    <CardEngine
      data={quote}
      size={size}
      layout={layout}
      mediaPosition="top"
      imageBleed="edge-to-edge"
      shadow="md"
      className={cn("border border-border/80 hover:border-primary/50 transition-all", className)}
      config={{
        href: (item) => `/quotes/${item.id}`,
        titleKey: "id",
        getTitle: (item) => item.title || `Perspective from ${getDisplayName(item)}`,
        getDescription: (item) => `"${item.quote}"`,
        actionLabel: "Read more",
        getBadges: (item) => [
          ...(item.type ? [{ label: item.type }] : []),
          ...(item.isFeatured ? [{ label: "Featured" }] : []),
        ],
        getMetaItems: (item) => [
          {
            icon: <User className="h-3.5 w-3.5" />,
            text: getDisplayName(item),
          },
          ...(getDisplayDesignation(item)
            ? [
                {
                  icon: <Quote className="h-3.5 w-3.5" />,
                  text: getDisplayDesignation(item),
                },
              ]
            : []),
        ],
      }}
    />
  );
}
