import React from "react";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import { cn } from "@/lib/utils";

interface CareerCardProps {
  career: {
    id: string;
    title: string;
    slug: string;
    shortDesc?: string | null;
    location: string;
    type: string;
  };
  className?: string;
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "vertical";
  variant?: any;
}

function formatCareerType(value: string) {
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function CareerCard({ career, className, size = "md", layout }: CareerCardProps) {
  return (
    <CardEngine
      data={career}
      size={size}
      layout={layout}
      mediaPosition="top"
      imageBleed="edge-to-edge"
      shadow="md"
      className={cn("border border-border/80 hover:border-primary/50 transition-all", className)}
      config={{
        href: (item) => `/careers/${item.slug}`,
        titleKey: "title",
        descriptionKey: "shortDesc",
        actionLabel: "View role",
        getMetaItems: (item) => [
          {
            icon: <MapPin className="h-3 w-3 shrink-0" />,
            text: item.location,
          },
          {
            icon: <BriefcaseBusiness className="h-3 w-3 shrink-0" />,
            text: formatCareerType(item.type),
          },
        ],
      }}
    />
  );
}
