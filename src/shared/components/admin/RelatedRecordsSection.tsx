"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export interface RelatedRecord {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  status?: string;
}

interface RelatedRecordsSectionProps {
  title: string;
  records?: RelatedRecord[];
  hrefPrefix: string;
  emptyLabel?: string;
  maxDisplay?: number;
  variant?: "grid" | "list" | "badges";
  className?: string;
}

export function RelatedRecordsSection({
  title,
  records,
  hrefPrefix,
  emptyLabel = "No related records",
  maxDisplay,
  variant = "list",
  className,
}: RelatedRecordsSectionProps) {
  const locale = useLocale();
  const resolvedLocale = locale === "default" ? "en" : locale;

  if (!records || records.length === 0) {
    return (
      <Card className={cn("border-border", className)}>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground/50 text-xs">{emptyLabel}</p>
        </CardContent>
      </Card>
    );
  }

  const displayRecords = maxDisplay ? records.slice(0, maxDisplay) : records;
  const remaining = maxDisplay ? Math.max(0, records.length - maxDisplay) : 0;

  if (variant === "badges") {
    return (
      <Card className={cn("border-border", className)}>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-1.5">
            {records.map((record) => (
              <Link key={record.id} href={`/${resolvedLocale}/admin/${hrefPrefix}/${record.id}`}>
                <Badge
                  variant="secondary"
                  className="hover:bg-muted-foreground/10 cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors"
                >
                  {record.title}
                  <ExternalLink className="ml-1 h-2.5 w-2.5 opacity-50" />
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("border-border", className)}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm font-semibold">
          <span>{title}</span>
          <span className="bg-muted text-muted-foreground inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold">
            {records.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            variant === "grid" ? "grid grid-cols-1 gap-2 sm:grid-cols-2" : "flex flex-col gap-1"
          )}
        >
          {displayRecords.map((record) => (
            <Link
              key={record.id}
              href={`/${resolvedLocale}/admin/${hrefPrefix}/${record.id}`}
              className="hover:bg-muted/50 group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors"
            >
              {record.imageUrl && (
                <div className="bg-muted h-8 w-8 shrink-0 overflow-hidden rounded-md">
                  <img
                    src={record.imageUrl}
                    alt={record.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-foreground text-sm leading-tight font-medium group-hover:underline">
                  {record.title}
                </p>
                {record.subtitle && (
                  <p className="text-muted-foreground truncate text-xs">{record.subtitle}</p>
                )}
              </div>
              {record.status && (
                <Badge
                  variant="outline"
                  className="shrink-0 rounded-full border-0 px-2 py-0 text-xs font-medium tracking-wider uppercase"
                >
                  {record.status}
                </Badge>
              )}
              <ArrowUpRight className="text-muted-foreground/30 group-hover:text-foreground h-3.5 w-3.5 shrink-0 transition-colors" />
            </Link>
          ))}
          {remaining > 0 && (
            <p className="text-muted-foreground/50 px-3 pt-1 text-xs">
              +{remaining} more {remaining === 1 ? "record" : "records"}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
