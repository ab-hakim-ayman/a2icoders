import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminPageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: LucideIcon;
  eyebrow?: React.ReactNode;
  badges?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function AdminPageHeader({
  title,
  description,
  icon: Icon,
  eyebrow,
  badges,
  actions,
  className,
}: AdminPageHeaderProps) {
  return (
    <div className={cn("border-border/60 space-y-4 md:space-y-5 xl:space-y-6 3xl:space-y-8 5xl:space-y-10 border-b pb-6 md:pb-8 xl:pb-10 3xl:pb-12 5xl:pb-14", className)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          {Icon && (
            <span className="bg-primary-subtle text-primary border-primary/20 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-none sm:rounded-lg border shadow-sm">
              <Icon className="h-5 w-5" />
            </span>
          )}
          <div className="space-y-1.5 pt-1">
            {eyebrow && (
              <p className="text-primary text-[10px] font-black tracking-[0.2em] uppercase">
                {eyebrow}
              </p>
            )}
            <h1 className="text-foreground text-2xl font-bold tracking-tight md:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
                {description}
              </p>
            )}
            {badges && <div className="flex flex-wrap items-center gap-2 pt-2">{badges}</div>}
          </div>
        </div>

        {actions && (
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">{actions}</div>
        )}
      </div>
    </div>
  );
}
