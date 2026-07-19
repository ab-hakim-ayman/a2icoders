import React from "react";
import {
  Activity,
  BookOpen,
  BriefcaseBusiness,
  Clock3,
  FolderKanban,
  Images,
  MessageSquareQuote,
  Users,
} from "lucide-react";
import { getPublicHealth } from "@/shared/server/site-status/public-health.service";
import { getPublicStats } from "@/shared/server/site-status/public-stats.service";
import { AnimatedCount } from "./AnimatedCount";
import { cn } from "@/lib/utils";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";

function formatDateTime(value: string | null, locale: string) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

interface AdminStatsOverviewProps {
  locale: string;
  variant?: "default" | "minimal" | "luxury";
}

export async function AdminStatsOverview({ locale, variant = "default" }: AdminStatsOverviewProps) {
  const [stats, health] = await Promise.all([getPublicStats(), getPublicHealth()]);

  const isHealthy = health.status === "ok";
  const isDbUp = health.checks.database === "up";

  const primaryCards = [
    {
      key: "publishedContent",
      label: "Published Content",
      value: stats.overview.publishedContent,
      helper: "Published Content Description",
      icon: Activity,
    },
    {
      key: "showcase",
      label: "Showcase Assets",
      value: stats.overview.activeShowcase,
      helper: "Showcase Assets Description",
      icon: FolderKanban,
    },
    {
      key: "business",
      label: "Business Records",
      value: stats.overview.activeBusinessRecords,
      helper: "Business Records Description",
      icon: BriefcaseBusiness,
    },
    {
      key: "brand",
      label: "Brand Assets",
      value: stats.overview.configuredBrandAssets,
      helper: "Brand Assets Description",
      icon: Images,
    },
  ];

  const moduleCards = [
    { key: "projects", label: "Projects", value: stats.entities.projects, icon: FolderKanban },
    { key: "blogs", label: "Blogs", value: stats.entities.blogs, icon: BookOpen },
    {
      key: "teams",
      label: "Teams",
      value: stats.entities.teams + stats.entities.teamMembers,
      icon: Users,
    },
    {
      key: "testimonials",
      label: "Testimonials",
      value: stats.entities.testimonials,
      icon: MessageSquareQuote,
    },
  ];

  return (
    <section className="w-full max-w-full space-y-6 md:space-y-8 xl:space-y-10 3xl:space-y-12 5xl:space-y-14 overflow-hidden antialiased">
      <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8">
        {primaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <Card
              key={card.key}
              className={cn(
                "group border-border/70 bg-card hover:border-border-strong relative min-h-[140px] min-w-0 overflow-hidden shadow-xs transition-all duration-300 hover:-translate-y-0.5",
                variant === "luxury" &&
                  "border-primary/20 from-card to-primary/[0.01] bg-gradient-to-br",
                variant === "minimal" && "border-border/40 bg-transparent shadow-none"
              )}
            >
              <div className="bg-primary/5 group-hover:bg-primary/10 pointer-events-none absolute -top-4 -right-4 h-24 w-24 rounded-full blur-xl transition-opacity" />

              <CardContent className="relative z-10 flex h-full w-full items-start justify-between gap-4 p-5 sm:p-6 xl:p-7 3xl:p-8 5xl:p-10">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="text-muted-foreground/80 block truncate text-[10px] font-bold tracking-[0.2em] uppercase">
                    {card.label}
                  </p>

                  <div className="inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
                    <AnimatedCount
                      value={card.value}
                      locale={locale}
                      variant="glow"
                      size="4xl"
                      className="text-foreground pt-1"
                    />
                  </div>

                  <p className="text-muted-foreground/70 line-clamp-2 pt-2 text-xs leading-relaxed font-medium break-words md:line-clamp-none">
                    {card.helper}
                  </p>
                </div>

                <div className="bg-primary/10 text-primary border-primary/10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none sm:rounded-xl border select-none">
                  <Icon className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid w-full items-start gap-6 lg:grid-cols-[1.2fr_0.8fr] xl:gap-8 3xl:gap-10 5xl:gap-12 3xl:grid-cols-5 5xl:grid-cols-8">
        <Card className="border-border/70 bg-card flex w-full min-w-0 flex-col justify-between shadow-xs">
          <CardHeader className="flex w-full flex-row items-start justify-between gap-4 space-y-0 p-5 pb-0 sm:p-6 xl:p-7 xl:pb-0 3xl:p-8 3xl:pb-0 5xl:p-10 5xl:pb-0">
            <div className="min-w-0 flex-1">
              <CardTitle className="text-foreground truncate text-lg font-bold tracking-tight">
                <I18n>Snapshot Title</I18n>
              </CardTitle>
              <CardDescription className="text-muted-foreground mt-1 text-xs leading-relaxed font-medium break-words">
                <I18n>Snapshot Description</I18n>
              </CardDescription>
            </div>
            <div className="bg-muted text-muted-foreground border-border/40 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none sm:rounded-xl border select-none">
              <Clock3 className="h-4 w-4" />
            </div>
          </CardHeader>

          <CardContent className="mt-1 p-5 sm:p-6 xl:p-7 xl:pt-2 3xl:p-8 3xl:pt-3 5xl:p-10 5xl:pt-4">
            <div className="grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8">
              {moduleCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.key}
                    className="border-border/80 bg-background/50 hover:bg-background/80 w-full min-w-0 rounded-none sm:rounded-xl border p-4 transition-colors"
                  >
                    <div className="flex w-full min-w-0 items-center gap-3">
                      <div className="bg-card text-muted-foreground border-border/60 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none sm:rounded-lg border shadow-xs select-none">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-muted-foreground/90 block truncate text-[11px] font-semibold tracking-wider uppercase">
                          {card.label}
                        </p>
                        <div className="block truncate">
                          <AnimatedCount
                            value={card.value}
                            locale={locale}
                            variant="primary"
                            size="xl"
                            className="text-foreground"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card flex w-full min-w-0 flex-col justify-between shadow-xs">
          <CardHeader className="flex w-full flex-row items-start justify-between gap-4 space-y-0 p-5 pb-0 sm:p-6 xl:p-7 xl:pb-0 3xl:p-8 3xl:pb-0 5xl:p-10 5xl:pb-0">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-primary truncate text-[10px] font-bold tracking-[0.25em] uppercase">
                <I18n>System Status</I18n>
              </p>
              <CardTitle className="text-foreground truncate text-lg font-bold tracking-tight">
                <I18n>Integrity Title</I18n>
              </CardTitle>
            </div>

            <Badge
              variant="outline"
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase transition-colors select-none",
                isHealthy
                  ? "border-success/20 bg-success/10 text-success"
                  : "border-warning/20 bg-warning/10 text-warning"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 animate-pulse rounded-full",
                  isHealthy ? "bg-success" : "bg-warning"
                )}
              />
              {isHealthy ? "Healthy" : "Degraded"}
            </Badge>
          </CardHeader>

          <CardContent className="p-5 sm:p-6 xl:p-7 xl:pt-2 3xl:p-8 3xl:pt-3 5xl:p-10 5xl:pt-4">
            <p className="text-muted-foreground text-xs leading-relaxed font-medium break-words">
              <I18n>Integrity Description</I18n>
            </p>

            <dl className="mt-6 w-full min-w-0 space-y-3.5">
              <div className="border-border/40 flex w-full items-center justify-between gap-4 border-b pb-3">
                <dt className="text-muted-foreground shrink-0 text-xs font-medium">
                  <I18n>Database Status</I18n>
                </dt>
                <dd
                  className={cn(
                    "truncate text-xs font-bold tracking-wide uppercase",
                    isDbUp ? "text-success" : "text-destructive"
                  )}
                >
                  {isDbUp ? "Database Up" : "Database Down"}
                </dd>
              </div>

              <div className="border-border/40 flex w-full items-center justify-between gap-4 border-b pb-3">
                <dt className="text-muted-foreground shrink-0 text-xs font-medium">
                  <I18n>Last Updated</I18n>
                </dt>
                <dd className="text-foreground min-w-0 truncate text-right text-xs font-semibold">
                  {formatDateTime(stats.overview.lastUpdatedAt, locale)}
                </dd>
              </div>

              <div className="border-border/40 flex w-full items-center justify-between gap-4 border-b pb-3">
                <dt className="text-muted-foreground shrink-0 text-xs font-medium">
                  <I18n>Last Health Check</I18n>
                </dt>
                <dd className="text-foreground min-w-0 truncate text-right text-xs font-semibold">
                  {formatDateTime(health.checkedAt, locale)}
                </dd>
              </div>

              <div className="border-border/40 flex w-full items-center justify-between gap-4 border-b pb-3">
                <dt className="text-muted-foreground shrink-0 text-xs font-medium">
                  <I18n>Careers And Partners</I18n>
                </dt>
                <dd className="text-foreground min-w-0 truncate text-right text-xs font-bold">
                  <AnimatedCount
                    value={stats.entities.careers + stats.entities.partners}
                    locale={locale}
                    size="sm"
                    className="text-foreground"
                  />
                </dd>
              </div>

              <div className="flex w-full items-center justify-between gap-4">
                <dt className="text-muted-foreground shrink-0 text-xs font-medium">
                  <I18n>Taxonomy Coverage</I18n>
                </dt>
                <dd className="text-foreground min-w-0 truncate text-right text-xs font-bold">
                  <AnimatedCount
                    value={
                      stats.entities.categories +
                      stats.entities.tags +
                      stats.entities.specializations
                    }
                    locale={locale}
                    size="sm"
                    className="text-foreground"
                  />
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
