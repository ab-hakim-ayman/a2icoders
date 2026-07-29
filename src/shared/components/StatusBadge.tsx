"use client";

import { cn } from "@/lib/utils";
import { enumLabel } from "@/shared/utils/enum-label";

export type StatusType =
  | "PUBLISHED"
  | "ACTIVE"
  | "DRAFT"
  | "PENDING"
  | "ARCHIVED"
  | "INACTIVE"
  | "REJECTED"
  | "DELETED"
  | string;

export interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  showDot?: boolean;
}

interface StatusConfig {
  badge: string;
  dot: string;
  pulse?: boolean;
}

const statusStyleMap: Record<string, StatusConfig> = {
  // 🟢 Success Statuses
  PUBLISHED: {
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    dot: "bg-emerald-500",
    pulse: true,
  },
  ACTIVE: {
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    dot: "bg-emerald-500",
    pulse: true,
  },

  // 🟡 Warning / Draft Statuses
  DRAFT: {
    badge: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20",
    dot: "bg-zinc-400",
  },
  PENDING: {
    badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    dot: "bg-amber-500",
    pulse: true,
  },

  // ⚪ Neutral / Muted Statuses
  ARCHIVED: {
    badge: "bg-slate-500/10 text-slate-500 dark:text-slate-400 border-slate-500/20",
    dot: "bg-slate-400",
  },
  INACTIVE: {
    badge: "bg-slate-500/10 text-slate-500 dark:text-slate-400 border-slate-500/20",
    dot: "bg-slate-400",
  },

  // 🔴 Error / Danger Statuses
  REJECTED: {
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    dot: "bg-rose-500",
  },
  DELETED: {
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    dot: "bg-rose-500",
  },
};

const defaultStyleConfig: StatusConfig = {
  badge: "bg-muted/80 text-muted-foreground border-border/80",
  dot: "bg-muted-foreground/60",
};

export function StatusBadge({
  status,
  className,
  showDot = true,
}: StatusBadgeProps) {
  const normalizedStatus = (status || "").toUpperCase();
  const config = statusStyleMap[normalizedStatus] || defaultStyleConfig;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase select-none transition-all shadow-2xs backdrop-blur-md",
        config.badge,
        className
      )}
    >
      {showDot && (
        <span className="relative flex h-1.5 w-1.5 items-center justify-center">
          {config.pulse && (
            <span
              className={cn(
                "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
                config.dot
              )}
            />
          )}
          <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", config.dot)} />
        </span>
      )}
      <span>{enumLabel(status)}</span>
    </span>
  );
}