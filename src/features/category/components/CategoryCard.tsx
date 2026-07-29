"use client";

import { FileText } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Category } from "../types/category.types";

export interface CategoryCardProps extends React.HTMLAttributes<HTMLElement> {
  category: Category;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function CategoryCard({
  category,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: CategoryCardProps) {
  if (hide || !category) return null;

  const config: CardConfig<Category> = {
    href: `/categories/${category.slug}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    actionLabel: "Browse",
    getBadges: (c) => [{ label: c.scope }],
    getMetaItems: (c) =>
      c.blogs && c.blogs.length > 0
        ? [
            {
              icon: <FileText className="h-3.5 w-3.5" />,
              text: `${c.blogs.length} blogs`,
            },
          ]
        : [],
  };

  return (
    <CardEngine
      data={category}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
