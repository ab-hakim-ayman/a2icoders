"use client";

import { Link } from "@/shared/i18n";
import { Users, Shield, Lightbulb, UserCog, ArrowRight, Layers } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import { Team } from "../types/team.types";

const teamCardVariants = cva(
  "group relative flex flex-col justify-between overflow-hidden transition-all duration-300 w-full min-h-[260px]",
  {
    variants: {
      variant: {
        classic: "border border-border/40 bg-card rounded-xl ui-card-hover cursor-pointer",
        glassmorphic:
          "bg-card/40 /20 backdrop-blur-md border border-border/50 rounded-xl hover:bg-card/20 hover:border-border-strong shadow-3xs",
        brutalist:
          "border-2 border-border-strong bg-background rounded-none shadow-brand hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none",
        "gradient-glow":
          "bg-card border border-border/80 rounded-xl shadow-3xs hover:border-primary/40 relative after:absolute after:inset-0 after:rounded-xl after:bg-radial-gradient after:from-primary/5 after:to-transparent after:opacity-0 hover:after:opacity-100 after:transition-opacity after:-z-10",
        minimal:
          "bg-transparent border border-border/40 hover:border-border-strong rounded-xl shadow-none",
      },
      size: {
        sm: "p-4 text-xs",
        default: "p-5 text-sm",
        lg: "p-6 text-base",
      },
    },
    defaultVariants: {
      variant: "classic",
      size: "default",
    },
  }
);

interface TeamCardProps extends VariantProps<typeof teamCardVariants> {
  team: Team;
  className?: string;
}

export function TeamCard({ team, variant = "classic", size, className }: TeamCardProps) {
  const isBrutalist = variant === "brutalist";

  const getTypeIcon = () => {
    switch (team.type) {
      case "LEADERSHIP":
        return <Shield className="h-4 w-4" />;
      case "DEPARTMENT":
        return <UserCog className="h-4 w-4" />;
      case "PROJECT":
        return <Lightbulb className="h-4 w-4" />;
      case "PUBLIC_GROUP":
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const visibleMembers = team.members?.filter((member) => member.isVisible).length || 0;

  return (
    <article className={cn(teamCardVariants({ variant, size, className }))}>
      <div className="space-y-4">
        <div className="flex w-full items-center justify-between gap-3">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-105",
              isBrutalist
                ? "border-border-strong bg-warning rounded-none text-zinc-950"
                : "border-primary/10 bg-primary/5 text-primary rounded-lg"
            )}
          >
            {getTypeIcon()}
          </div>

          <span
            className={cn(
              "text-[9px] font-black tracking-widest uppercase",
              isBrutalist ? "text-foreground font-mono" : "text-muted-foreground/80"
            )}
          >
            {team.type.split("_").join(" ")}
          </span>
        </div>

        <div className="space-y-1">
          <h3
            className={cn(
              "text-foreground group-hover:text-primary line-clamp-1 text-base leading-snug font-bold tracking-tight transition-colors",
              isBrutalist && "font-mono uppercase"
            )}
          >
            <Link href={`/teams/${team.slug}`}>{team.title}</Link>
          </h3>

          {team._count !== undefined && (
            <div className="text-muted-foreground flex items-center gap-1.5 text-[10px] font-bold tracking-wide uppercase">
              <Layers className="text-primary/70 h-3 w-3 shrink-0" />
              <span>
                {visibleMembers} <I18n>Visible Members</I18n>
              </span>
            </div>
          )}
        </div>

        <div className="pt-0.5">
          {team.shortDesc ? (
            <p className="text-muted-foreground line-clamp-2 max-w-xl text-xs leading-relaxed font-medium">
              {team.shortDesc}
            </p>
          ) : (
            <p className="text-muted-foreground/60 text-xs leading-relaxed italic">
              <I18n>No description provided.</I18n>
            </p>
          )}
        </div>
      </div>

      <div className="border-border/50 relative z-10 mt-6 flex items-center justify-between gap-3 border-t pt-3.5">
        <div className="flex flex-wrap gap-2">
          {team.status === "PUBLISHED" ? (
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-[9px] font-black tracking-wider uppercase",
                isBrutalist
                  ? "text-background border-border-strong rounded-none bg-black font-mono"
                  : "bg-success/10 text-success border-success/20"
              )}
            >
              <I18n>Active</I18n>
            </span>
          ) : (
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-[9px] font-black tracking-wider uppercase",
                isBrutalist
                  ? "border-border bg-surface-elevated text-foreground rounded-none font-mono"
                  : "bg-surface-elevated text-foreground border-border/80"
              )}
            >
              <I18n>Draft</I18n>
            </span>
          )}
        </div>

        <Button
          variant={isBrutalist ? "default" : "link"}
          className={cn(
            "text-foreground group-hover:text-primary h-auto justify-end gap-1 p-0 text-xs font-bold transition-colors",
            isBrutalist
              ? "border-border-strong bg-info hover:bg-info/80 rounded-md border-2 px-3 py-1.5 font-mono text-zinc-950 shadow-md"
              : ""
          )}
          onClick={() => window.open(`/teams/${team.slug}`, "_self")}
        >
          <span>
            <I18n>View team</I18n>
          </span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </div>
    </article>
  );
}
