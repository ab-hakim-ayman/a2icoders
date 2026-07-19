"use client";
import Image from "next/image";
import { Award, CalendarDays, ChevronRight } from "lucide-react";

import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Achievement } from "../types/achievement.types";

interface AchievementCardProps {
  achievement: Achievement;
  isAdmin?: boolean;
}

export function AchievementCard({ achievement, isAdmin }: AchievementCardProps) {
  const achievedOn = achievement.achievedAt
    ? new Date(achievement.achievedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <article className="group hover:border-border-strong border-border bg-card hover:bg-muted relative flex h-full min-h-[480px] w-full flex-col overflow-hidden border p-5 shadow-sm transition-all duration-300 hover:translate-y-[-2px] hover:shadow-md">
      <div className="mb-5 min-w-0">
        <h3 className="text-foreground line-clamp-2 text-lg leading-6 font-semibold">
          <Link
            href={`/achievements/${achievement.id}`}
            className="hover:text-primary before:absolute before:inset-0 before:content-['']"
          >
            {achievement.title}
          </Link>
        </h3>

        <div className="text-muted-foreground mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="bg-muted inline-flex items-center gap-1.5 rounded-md px-2 py-1">
            <Award className="h-3.5 w-3.5" />
            {achievement.icon || "Achievement"}
          </span>

          {achievedOn && (
            <span className="bg-muted inline-flex items-center gap-1.5 rounded-md px-2 py-1">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              <span>{achievedOn}</span>
            </span>
          )}

          {achievement.issuer && (
            <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center gap-1.5 rounded-md border px-2 py-1">
              {achievement.issuer}
            </span>
          )}
        </div>
      </div>

      <div className="mb-5 min-h-[115px] flex-1">
        {achievement.shortDesc ? (
          <p className="text-foreground line-clamp-4 text-sm leading-6">{achievement.shortDesc}</p>
        ) : (
          <p className="text-muted-foreground text-sm leading-6 italic">
            <I18n>No achievement description provided.</I18n>
          </p>
        )}
      </div>

      {achievement.heroImage ? (
        <div className="relative mb-5 h-40 overflow-hidden">
          <Image
            src={achievement.heroImage}
            alt={achievement.title}
            fill
            unoptimized
             className="object-cover transition duration-500 group-hover:scale-105 rounded-none sm:rounded-md"
          />
        </div>
      ) : null}

      <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-2">
        <div className="flex max-w-[65%] flex-wrap gap-2">
          {isAdmin ? (
            achievement.status === "PUBLISHED" ? (
              <span className="border-success/20 bg-success/10 text-success rounded-full border px-2.5 py-1 text-[10px] font-semibold">
                <I18n>Published</I18n>
              </span>
            ) : (
              <span className="border-warning/20 bg-warning/10 text-warning rounded-full border px-2.5 py-1 text-[10px] font-semibold">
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
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
        >
          {isAdmin ? "Edit" : "View details"}
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
