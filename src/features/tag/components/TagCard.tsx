"use client";
import { Link } from "@/shared/i18n";
import { Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { type VariantProps } from "class-variance-authority";
import { cardVariants } from "@/shared/components/card-variants";
import I18n from "@/shared/components/I18n";
import { Tag } from "../types/tag.types";

interface TagCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  tag: Tag;
  hide?: boolean;
}

export function TagCard({ tag, hide, variant, size, className, ...props }: TagCardProps) {
  if (hide) return null;

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-primary relative flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <Hash className="h-6 w-6" />
          </span>
          <h3 className="line-clamp-2 min-h-[3rem] text-base font-bold">
            <Link href={"/tags/" + tag.slug} className="hover:text-primary transition-colors">
              #{tag.title}
            </Link>
          </h3>
        </div>

        {tag.blogs && tag.blogs.length > 0 && (
          <span className="border-border bg-muted/50 text-muted-foreground shrink-0 rounded-full border px-3 py-0.5 text-xs font-semibold">
            {tag.blogs.length} <I18n>blogs</I18n>
          </span>
        )}
      </div>

      <div className="flex-1">
        {tag.shortDesc ? (
          <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
            {tag.shortDesc}
          </p>
        ) : (
          <p className="text-muted-foreground/60 text-sm italic">
            <I18n>No description provided.</I18n>
          </p>
        )}
      </div>

      <div className="border-border mt-auto flex items-center justify-between border-t pt-3">
        <span
          className={cn(
            "inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold",
            tag.status === "PUBLISHED"
              ? "border-success/20 text-success bg-success/10"
              : tag.status === "ARCHIVED"
                ? "border-border bg-muted/50 text-muted-foreground"
                : "border-warning/20 bg-warning/10 text-warning"
          )}
        >
          {tag.status === "PUBLISHED"
            ? "Published"
            : tag.status === "ARCHIVED"
              ? "Archived"
              : "Draft"}
        </span>

        <Link
          href={"/admin/tags/" + tag.id + "/edit"}
          className="text-primary text-xs font-semibold transition-colors hover:underline"
        >
          <I18n>Edit Tag</I18n>
        </Link>
      </div>
    </article>
  );
}
