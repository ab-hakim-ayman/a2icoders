"use client";

import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Award, CalendarDays, ChevronRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Achievement } from "../types/achievement.types";

// 🎯 CVA Variance ডেফিনিশন (AchievementCard-এর জন্য)
const achievementCardVariants = cva(
  "group relative flex h-full w-full flex-col overflow-hidden shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
  {
    variants: {
      variant: {
        default:
          "border-border bg-card hover:border-border-strong hover:bg-muted/30 border rounded-xl",
        outline:
          "border-border bg-transparent hover:border-primary/50 hover:bg-primary/5 border rounded-xl",
        glass:
          "border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 border rounded-xl hover:shadow-lg",
        gradient:
          "border-border bg-gradient-to-b from-card/90 to-muted/40 hover:from-card hover:to-muted/70 border rounded-xl",
        minimal:
          "border-transparent bg-transparent hover:bg-muted/40 rounded-xl",
      },
      size: {
        sm: "p-4 gap-2",
        md: "p-6 gap-3",
        lg: "p-6 gap-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface AchievementCardProps
  extends React.HTMLAttributes<HTMLElement>,
  VariantProps<typeof achievementCardVariants> {
  achievement: Achievement;
  isAdmin?: boolean;
  hide?: boolean;
}

export function AchievementCard({
  achievement,
  isAdmin,
  hide,
  variant,
  size,
  className,
  ...props
}: AchievementCardProps) {
  if (hide) return null;

  const achievedOn = achievement.achievedAt
    ? new Date(achievement.achievedAt).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
    : null;

  return (
    <article
      className={cn(achievementCardVariants({ variant, size, className }))}
      {...props}
    >
      {/* 🟢 ১. হেডার ও ব্যাজ সেকশন */}
      <div className="mb-2 min-w-0">
        <h3
          className={cn(
            "text-foreground line-clamp-2 font-bold leading-6 min-h-[3rem]",
            size === "sm" ? "text-sm min-h-[2.5rem]" : size === "lg" ? "text-lg min-h-[3.5rem]" : "text-base"
          )}
        >
          <Link
            href={`/achievements/${achievement.id}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {achievement.title}
          </Link>
        </h3>

        <div className="text-muted-foreground mt-3 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="bg-muted/60 border-border inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium">
            <Award className="h-3.5 w-3.5 text-primary" />
            {achievement.icon || "Achievement"}
          </span>

          {achievedOn && (
            <span className="bg-muted/60 border-border inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              <span>{achievedOn}</span>
            </span>
          )}

          {achievement.issuer && (
            <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium">
              {achievement.issuer}
            </span>
          )}
        </div>
      </div>

      {/* 🟢 ২. ডেসক্রিপশন (flex-1 পুরো ফাঁকা স্থান কাভার করে সমান হাইট রাখবে) */}
      <div className="mb-3 flex-1">
        {achievement.shortDesc ? (
          <p
            className={cn(
              "text-muted-foreground line-clamp-3 leading-relaxed",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            {achievement.shortDesc}
          </p>
        ) : (
          <p
            className={cn(
              "text-muted-foreground/60 leading-relaxed italic",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            <I18n>No achievement description provided.</I18n>
          </p>
        )}
      </div>

      {/* 🟢 ৩. হিরো ইমেজ (যদি থাকে) */}
      {achievement.heroImage && (
        <div
          className={cn(
            "bg-muted/30 relative mb-3 w-full overflow-hidden rounded-lg",
            size === "sm" ? "h-28" : size === "lg" ? "h-44" : "h-36"
          )}
        >
          <Image
            src={achievement.heroImage}
            alt={achievement.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* 🟢 ৪. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <div className="flex max-w-[65%] flex-wrap gap-1.5">
          {isAdmin ? (
            achievement.status === "PUBLISHED" ? (
              <span className="border-emerald-500/20 bg-emerald-500/10 text-emerald-500 rounded-full border px-2 py-0.5 text-xs font-semibold">
                <I18n>Published</I18n>
              </span>
            ) : (
              <span className="border-amber-500/20 bg-amber-500/10 text-amber-500 rounded-full border px-2 py-0.5 text-xs font-semibold">
                <I18n>Draft</I18n>
              </span>
            )
          ) : null}
        </div>

        <Link
          href={
            isAdmin
              ? `/admin/achievements/${achievement.id}/edit`
              : `/achievements/${achievement.id}`
          }
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
        >
          {isAdmin ? "Edit" : "View details"}
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}