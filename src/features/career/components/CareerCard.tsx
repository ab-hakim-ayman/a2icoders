"use client";

import { BriefcaseBusiness, MapPin, ArrowRight } from "lucide-react";
import { Link } from "@/shared/i18n";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";

import { Button } from "@/components/ui/button";
import { Career } from "../types/career.types";

const careerCardVariants = cva(
  "group relative flex h-full w-full transition-all duration-300 border overflow-hidden",
  {
    variants: {
      variant: {
        classic: "rounded-xl border-border bg-card text-foreground ui-card-hover cursor-pointer",
        glassmorphic:
          "rounded-xl bg-card/40 /20 backdrop-blur-md border-border hover:bg-card/20 hover:border-border-strong shadow-2xs",
        brutalist:
          "bg-background border-2 border-border-strong rounded-none shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none",
        "gradient-glow":
          "rounded-xl bg-card border-border shadow-2xs hover:border-primary/40 relative after:absolute after:inset-0 after:rounded-xl after:bg-radial-gradient after:from-primary/5 after:to-transparent after:opacity-0 hover:after:opacity-100 after:transition-opacity after:-z-10",
        minimal: "rounded-xl border-border bg-surface-elevated/30 text-foreground shadow-xs",
      },
      layout: {
        vertical: "flex-col h-full p-6",
        horizontal: "flex-col md:flex-row md:items-start gap-6 min-h-[180px] p-6",
      },
      size: {
        sm: "p-4 text-xs",
        default: "p-6 text-sm",
        lg: "p-6 text-base",
      },
    },
    defaultVariants: {
      variant: "classic",
      layout: "vertical",
      size: "default",
    },
  }
);

interface CareerCardProps extends VariantProps<typeof careerCardVariants> {
  career: Career;
  className?: string;
  showStatus?: boolean;
  hide?: boolean;
}

function formatCareerType(value: string) {
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function CareerCard({
  career,
  variant = "classic",
  layout,
  size,
  showStatus = false,
  className,
  hide,
}: CareerCardProps) {
  if (hide) return null;
  const isBrutalist = variant === "brutalist";
  const titleSize = size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base";

  return (
    <article className={cn(careerCardVariants({ variant, layout, size, className }))}>
      <div
        className={cn(
          "flex h-full min-w-0 flex-1 gap-4",
          layout === "horizontal"
            ? "w-full flex-col md:flex-row md:items-start md:justify-between"
            : "flex-col justify-between"
        )}
      >
        {}
        <div className="min-w-0 flex-1 space-y-3.5">
          {}
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-primary inline-flex items-center gap-1 text-xs font-black tracking-widest uppercase">
                <MapPin className="h-3 w-3 shrink-0" />
                {career.location}
              </span>
              <span className="bg-border h-1 w-1 rounded-full" />
              <span className="text-muted-foreground inline-flex items-center gap-1 text-xs font-bold tracking-widest uppercase">
                <BriefcaseBusiness className="h-3 w-3 shrink-0" />
                {formatCareerType(career.type)}
              </span>
            </div>

            {}
            {showStatus && (
              <span
                className={cn(
                  "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-xs font-black tracking-wider uppercase",
                  career.status === "PUBLISHED"
                    ? "bg-success/10 text-success border-success/20"
                    : "bg-surface-elevated text-foreground border-border"
                )}
              >
                {career.status === "PUBLISHED" ? "Active" : "Closed"}
              </span>
            )}
          </div>

          {}
          <h3
            className={cn(
              "group-hover:text-primary line-clamp-1 leading-snug font-bold tracking-tight transition-colors",
              titleSize,
              isBrutalist ? "text-foreground font-mono uppercase" : "text-foreground"
            )}
          >
            {career.title}
          </h3>

          {}
          <p className="text-muted-foreground line-clamp-2 max-w-2xl text-xs leading-relaxed font-medium">
            {career.shortDesc ||
              "Explore ideas and practical knowledge from our core architecture team."}
          </p>
        </div>

        {}
        <div
          className={cn(
            "border-border border-t pt-3.5",
            layout === "horizontal" ? "shrink-0 md:self-center md:border-t-0 md:pt-0" : "w-full"
          )}
        >
          {}
          <Button
            variant={isBrutalist ? "default" : "outline"}
            className={cn(
              "shadow-3xs h-9 w-full justify-between gap-2 rounded-xl px-4 text-xs font-black tracking-wider uppercase transition-all duration-300 md:w-auto",
              isBrutalist
                ? "border-border-strong bg-info hover:bg-info/80 rounded-none border-2 text-zinc-950 shadow-md"
                : "border-border text-foreground hover:bg-muted/80 hover:-translate-y-0.5"
            )}
            onClick={() => window.open(`/careers/${career.slug}`, "_self")}
          >
            <span>
              <I18n>View role</I18n>
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
