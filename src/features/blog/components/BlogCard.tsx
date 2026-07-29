"use client";

import { CalendarDays, Clock3 } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import { CardConfig, CardLayout, CardSize, CardVariant } from "@/shared/components/cards/card-engine.types";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Blog } from "../types/blog.types";

export interface BlogCardProps extends React.HTMLAttributes<HTMLElement> {
  blog: Blog;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function BlogCard({
  blog,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: BlogCardProps) {
  if (hide || !blog) return null;

  const uniqueCategories = Array.from(
    new Map(blog.categories?.map((c) => [c.slug, c])).values()
  );

  const config: CardConfig<Blog> = {
    href: `/blogs/${blog.slug}`,
    titleKey: "title",
    descriptionKey: "excerpt",
    imageKey: "cardImage",
    actionLabel: "Read article",
    getMetaItems: (b) => [
      ...(b.publishedAt
        ? [
          {
            icon: <CalendarDays className="h-3.5 w-3.5" />,
            text: <FormattedDate date={b.publishedAt} /> as any,
          },
        ]
        : []),
      ...(b.readTime
        ? [
          {
            icon: <Clock3 className="h-3.5 w-3.5" />,
            text: `${b.readTime} min read`,
          },
        ]
        : []),
    ],
    getBadges: () =>
      uniqueCategories.slice(0, 2).map((c) => ({
        label: c.title,
        href: `/categories/${c.slug}`,
      })),
  };

  return (
    <CardEngine
      data={blog}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}