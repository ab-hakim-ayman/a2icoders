"use client";

import { Layers3 } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Gallery } from "../types/gallery.types";

export interface GalleryCardProps extends React.HTMLAttributes<HTMLElement> {
  gallery: Gallery;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function GalleryCard({
  gallery,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: GalleryCardProps) {
  if (hide || !gallery) return null;

  const config: CardConfig<Gallery> = {
    href: `/galleries/${gallery.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    imageKey: "coverImage",
    actionLabel: "View Collection",
    getMetaItems: (g) =>
      g.items && g.items.length > 0
        ? [
            {
              icon: <Layers3 className="h-3.5 w-3.5" />,
              text: `${g.items.length} Assets`,
            },
          ]
        : [],
  };

  return (
    <CardEngine
      data={gallery}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
