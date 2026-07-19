"use client";

import type { ReactNode } from "react";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { AlertTriangle, Search, Loader2 } from "lucide-react";

export type StateScreenType = "loading" | "notFound" | "error";
export type StateScreenVariant =
  "classic" | "glassmorphic" | "brutalist" | "gradient-glow" | "minimal";

interface StateScreenProps {
  state?: StateScreenType;
  variant?: StateScreenVariant;
  title?: string;
  description?: string;
  detail?: string | null;
  code?: string;
  actions?: ReactNode;
  compact?: boolean;
}

const typeStyles = {
  error: {
    badge: "text-destructive border-destructive/20 bg-destructive/5",
    dot: "bg-destructive shadow-brand shadow-destructive/50",
  },
  loading: {
    badge: "text-primary border-primary/20 bg-primary/5",
    dot: "bg-primary shadow-brand",
  },
  notFound: {
    badge: "text-muted-foreground border-border bg-muted/40",
    dot: "bg-muted-foreground",
  },
} as const;

function normalizeTitle(title: string) {
  const trimmed = title.trim();
  if (/^loading\s+/i.test(trimmed)) return "titles.loading";
  if (/^unable to load\s+/i.test(trimmed)) return "titles.unableToLoad";
  if (/not found\.?$/i.test(trimmed)) return "titles.notFound";
  return null;
}

export function StateScreen({
  state = "loading",
  variant = "classic",
  title,
  description,
  detail,
  code,
  actions,
  compact = false,
}: StateScreenProps) {
  const tStyle = typeStyles[state];

  const isMinimal = variant === "minimal";
  const isBrutalist = variant === "brutalist";
  const isGlass = variant === "glassmorphic";
  const isGlow = variant === "gradient-glow";

  const containerStyle = isMinimal
    ? "bg-transparent border-0 shadow-none p-4"
    : isBrutalist
      ? "border-4 border-border-strong bg-card rounded-none shadow-brand p-6 md:p-8"
      : isGlass
        ? "border border-border/20 bg-card/5 backdrop-blur-md rounded-xl p-6 md:p-10 shadow-xl"
        : isGlow
          ? "border border-border/80 bg-background rounded-xl p-6 md:p-10 shadow-brand"
          : "border border-border/70 bg-card rounded-xl p-6 md:p-10 shadow-2xs";

  const titleKey = title ? normalizeTitle(title) : null;
  const finalTitle = titleKey ? titleKey : (title ?? `${state}Title`);
  const finalDescription = description ?? `${state}Description`;
  const finalBadge = `${state}Badge`;

  return (
    <section
      className={`flex w-full items-center justify-center ${compact ? "py-6" : "min-h-[75vh] px-4 py-12"}`}
    >
      <ScrollReveal variant="blur-reveal" className="w-full max-w-5xl">
        <div className={`relative z-10 w-full overflow-hidden ${containerStyle}`}>
          {}
          {isGlow && (
            <div
              className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(var(--primary),0.08),transparent_100%)]"
              aria-hidden="true"
            />
          )}

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 3xl:grid-cols-5 5xl:grid-cols-8">
            {}
            <div
              className={`flex flex-col items-start space-y-6 rounded-xl p-6 ${
                isBrutalist
                  ? "bg-muted border-border-strong rounded-none border-2"
                  : "border-border/40 bg-muted/30 border"
              }`}
            >
              {}
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-black tracking-[0.2em] uppercase select-none ${
                  isBrutalist
                    ? "text-foreground border-border-strong bg-warning rounded-none border-2 shadow-md"
                    : tStyle.badge
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${isBrutalist ? "bg-foreground" : tStyle.dot}`}
                />
                <span>{finalBadge}</span>
              </div>

              {}
              <div className="pt-1">
                {code ? (
                  <h1
                    className={`text-5xl font-black tracking-tighter sm:text-6xl ${isBrutalist ? "text-foreground font-mono" : "text-foreground"}`}
                  >
                    {code}
                  </h1>
                ) : state === "loading" ? (
                  <div className="text-primary relative flex h-10 w-10 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin" />
                  </div>
                ) : state === "error" ? (
                  <div className="bg-destructive/10 text-destructive border-destructive/20 flex h-11 w-11 items-center justify-center rounded-none sm:rounded-xl border">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                ) : (
                  <div className="bg-muted text-muted-foreground border-border/60 flex h-11 w-11 items-center justify-center rounded-none sm:rounded-xl border">
                    <Search className="h-5 w-5" />
                  </div>
                )}
              </div>

              {}
              <div className="w-full space-y-2.5 pt-1 opacity-75">
                <div className="bg-border/80 h-1.5 w-full rounded-full" />
                <div className="bg-border/50 h-1.5 w-4/5 rounded-full" />
                <div className="bg-border/30 h-1.5 w-3/5 rounded-full" />
              </div>
            </div>

            {}
            <div className="space-y-4 text-left">
              <h2
                className={`leading-[1.12] tracking-tight ${
                  isMinimal
                    ? "text-2xl font-bold"
                    : isBrutalist
                      ? "font-mono text-3xl font-black uppercase"
                      : "text-foreground text-3xl font-extrabold sm:text-4xl"
                }`}
              >
                {finalTitle}
              </h2>

              <p
                className={`text-sm leading-relaxed sm:text-base ${isBrutalist ? "text-foreground font-mono" : "text-muted-foreground"}`}
              >
                {finalDescription}
              </p>

              {detail && (
                <div
                  className={`border px-4 py-3 text-xs leading-relaxed font-medium sm:text-sm ${
                    isBrutalist
                      ? "bg-card text-foreground border-border-strong rounded-none border-2 font-mono"
                      : "border-border/60 bg-muted/40 text-muted-foreground rounded-xl"
                  }`}
                >
                  {detail}
                </div>
              )}

              {actions && (
                <div className="animate-fade-in flex flex-wrap gap-2.5 pt-2">{actions}</div>
              )}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
