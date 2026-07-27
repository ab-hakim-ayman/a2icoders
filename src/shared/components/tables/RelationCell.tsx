"use client";

import { useState } from "react";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RelationItem {
  id: string;
  title: string;
}

interface RelationCellProps {
  items?: RelationItem[];
  hrefPrefix: string;
  locale?: string;
  emptyLabel?: string;
}

export function RelationCell({
  items,
  hrefPrefix,
  locale = "en",
  emptyLabel = "—",
}: RelationCellProps) {
  const [open, setOpen] = useState(false);
  const resolvedLocale = locale === "default" ? "en" : locale;

  if (!items || items.length === 0) {
    return <span className="text-muted-foreground/40 text-sm">{emptyLabel}</span>;
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        onClick={() => setOpen(!open)}
        className={cn(
          "text-primary hover:text-primary/80 inline-flex items-center gap-1 text-sm font-medium underline-offset-2 transition-colors hover:underline",
          open && "text-primary/80"
        )}
      >
        {items.length === 1 ? (
          <span className="truncate">{items[0].title}</span>
        ) : (
          <>
            <span className="max-w-[120px] truncate">{items[0].title}</span>
            <span className="bg-primary/10 text-primary inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-xs leading-none font-bold">
              +{items.length - 1}
            </span>
          </>
        )}
        <ChevronDown
          className={cn("h-3 w-3 shrink-0 transition-transform", open && "rotate-180")}
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="border-border bg-popover/95 w-56 rounded-xl border p-1.5 shadow-md backdrop-blur-xl"
      >
        <div className="text-muted-foreground mb-1 px-2 py-1 text-xs font-semibold tracking-wider uppercase">
          {items.length} item{items.length !== 1 ? "s" : ""}
        </div>
        <div className="flex max-h-48 flex-col gap-0.5 overflow-y-auto">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/${resolvedLocale}/admin/${hrefPrefix}/${item.id}`}
              onClick={() => setOpen(false)}
              className="text-foreground hover:bg-muted hover:text-foreground rounded-lg px-2 py-2 text-sm transition-colors"
            >
              <span className="line-clamp-1">{item.title}</span>
            </Link>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
