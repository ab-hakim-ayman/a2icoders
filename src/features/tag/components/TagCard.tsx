"use client";

import { FileText } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Tag } from "../types/tag.types";

export interface TagCardProps extends React.HTMLAttributes<HTMLElement> {
  tag: Tag;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function TagCard({
  tag,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: TagCardProps) {
  if (hide || !tag) return null;

  const config: CardConfig<Tag> = {
    href: `/tags/${tag.slug}`,
    getTitle: (t) => `#${t.title}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    actionLabel: "Browse",
    getMetaItems: (t) =>
      t.blogs && t.blogs.length > 0
        ? [
            {
              icon: <FileText className="h-3.5 w-3.5" />,
              text: `${t.blogs.length} blogs`,
            },
          ]
        : [],
  };

  return (
    <CardEngine
      data={tag}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
