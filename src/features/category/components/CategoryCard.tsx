"use client";
import { Link } from "@/shared/i18n";
import { FolderTree, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { Category } from "../types/category.types";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="group hover:border-primary/30 border-border/80 bg-card hover:bg-muted/30 relative flex w-full flex-col overflow-hidden rounded-none sm:rounded-lg border p-5 transition-all duration-300 hover:shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-primary relative flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <FolderTree className="h-6 w-6" />
          </span>
          <h3 className="text-foreground truncate text-lg font-bold tracking-tight">
            <Link
              href={`/categories/${category.slug}`}
              className="hover:text-primary transition-colors"
            >
              {category.title}
            </Link>
          </h3>
        </div>
        <span className="border-border/60 bg-muted/50 text-muted-foreground shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide">
          {String(category.order).padStart(2, "0")}
        </span>
      </div>

      {category.shortDesc && (
        <p className="text-muted-foreground mb-4 line-clamp-2 text-sm leading-relaxed">
          {category.shortDesc}
        </p>
      )}

      <div className="border-border/40 mt-auto flex items-center justify-between border-t pt-3">
        <div className="flex flex-wrap gap-1.5">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
              category.status === "PUBLISHED"
                ? "border-success/20 bg-success/10 text-success"
                : category.status === "ARCHIVED"
                  ? "border-border/60 bg-muted/50 text-muted-foreground"
                  : "border-warning/20 bg-warning/10 text-warning"
            )}
          >
            {category.status === "PUBLISHED"
              ? "Published"
              : category.status === "ARCHIVED"
                ? "Archived"
                : "Draft"}
          </span>
          <span className="border-border/60 bg-muted/30 text-muted-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold">
            {category.scope}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {category._count !== undefined && (
            <span className="text-muted-foreground text-xs font-semibold">
              {category._count.blogs} <I18n>blogs</I18n>
            </span>
          )}
          <ChevronRight className="text-primary h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>
    </article>
  );
}
